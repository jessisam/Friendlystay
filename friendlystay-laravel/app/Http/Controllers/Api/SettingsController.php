<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Throwable;

class SettingsController extends Controller
{
    private const ALLOWED_MIMES = 'jpg,jpeg,png,webp,svg';

    /**
     * Uploads live one level above the Laravel base path so the web server
     * serves them as static files (bypassing the /api router).
     * Override with LOGO_UPLOAD_DIR when needed.
     */
    public static function uploadsDir(): string
    {
        $candidates = array_filter([
            env('LOGO_UPLOAD_DIR'),
            base_path('../uploads'),
        ]);

        foreach ($candidates as $dir) {
            if (is_dir($dir) && is_writable($dir)) {
                return $dir;
            }
            if (@mkdir($dir, 0755, true) && is_writable($dir)) {
                return $dir;
            }
        }

        logger()->error('Logo upload dir not writable. Tried: '.implode(', ', $candidates));

        throw new \RuntimeException('Upload directory is not writable.');
    }

    // Public: current site logo URL (null when not customised)
    public function logo()
    {
        try {
            return response()->json([
                'success' => true,
                'logo_url' => Setting::get('site_logo'),
            ]);
        } catch (Throwable $e) {
            logger()->error('SettingsController logo Error: '.$e->getMessage());

            return response()->json(['success' => false, 'logo_url' => null], 500);
        }
    }

    // Admin: upload / replace site logo
    public function updateLogo(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'logo' => 'required|image|mimes:'.self::ALLOWED_MIMES.'|max:2048|dimensions:min_width=32,min_height=32',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid logo file.',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            $file = $request->file('logo');

            // Delete previous logo file to avoid orphaned uploads
            $old = Setting::get('site_logo');
            if ($old) {
                $oldPath = self::uploadsDir().'/'.basename(parse_url($old, PHP_URL_PATH));
                if (is_file($oldPath)) {
                    @unlink($oldPath);
                }
            }

            $name = 'logo-'.time().'-'.Str::random(6).'.'.$file->getClientOriginalExtension();
            $file->move(self::uploadsDir(), $name);

            $url = '/uploads/'.$name.'?v='.time();
            Setting::put('site_logo', $url);

            return response()->json([
                'success' => true,
                'message' => 'Logo updated',
                'logo_url' => $url,
            ]);
        } catch (Throwable $e) {
            logger()->error('SettingsController updateLogo Error: '.$e->getMessage());

            return response()->json([
                'success' => false,
                'message' => config('app.debug') ? $e->getMessage() : 'Failed to update logo.',
            ], 500);
        }
    }
}
