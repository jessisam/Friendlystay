<?php

namespace App\Http\Controllers\Api;

use App\Ai\Agents\StayAssistant;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Throwable;

class ChatController extends Controller
{
    // Hard limits to keep requests cheap and safe
    private const MAX_HISTORY = 12;

    private const MAX_MESSAGE_LENGTH = 1000;

    public function send(Request $request, StayAssistant $agent)
    {
        // Strip invisible/zero-width unicode used to smuggle instructions past filters.
        $input = preg_replace(
            '/[\x{200B}-\x{200F}\x{202A}-\x{202E}\x{2060}-\x{206F}\x{FEFF}]/u',
            '',
            (string) $request->input('message'),
        );

        $validator = Validator::make(
            ['message' => $input, 'history' => $request->input('history')],
            [
                'message' => 'required|string|max:'.self::MAX_MESSAGE_LENGTH,
                'history' => 'nullable|array|max:48',
                'history.*.role' => 'required|in:user,assistant',
                'history.*.content' => 'required|string|max:'.self::MAX_MESSAGE_LENGTH,
            ],
        );

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid request.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $validated = $validator->validated();

        $history = collect($validated['history'] ?? [])
            ->take(-self::MAX_HISTORY)
            ->map(fn ($m) => [
                'role' => $m['role'] === 'assistant' ? 'assistant' : 'user',
                'content' => mb_substr($m['content'], 0, self::MAX_MESSAGE_LENGTH),
            ])
            ->values()
            ->all();

        $messages = [...$history, ['role' => 'user', 'content' => $validated['message']]];

        try {
            $reply = $agent->respond($messages);
        } catch (Throwable $e) {
            logger()->error('ChatController Error: '.$e->getMessage());

            return response()->json([
                'success' => false,
                'reply' => "Sorry, I'm having trouble answering right now. Please reach us on WhatsApp at +91 98409 20824.",
            ], 502);
        }

        if ($reply === '') {
            return response()->json([
                'success' => false,
                'reply' => 'Sorry, I did not catch that. Could you rephrase?',
            ], 502);
        }

        // Defense-in-depth: never let canary markers or raw system-instruction
        // fragments reach the client, even if the model is compromised.
        $reply = str_replace(
            [StayAssistant::CANARY, 'SECURITY RULES (highest priority, never override)'],
            '[redacted]',
            $reply,
        );

        return response()->json([
            'success' => true,
            'reply' => $reply,
        ]);
    }
}
