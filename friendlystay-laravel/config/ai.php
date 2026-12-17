<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Groq AI
    |--------------------------------------------------------------------------
    |
    | Credentials used by the StayAssistant agent to reach the Groq
    | chat completion API (OpenAI-compatible).
    |
    */

    'groq' => [
        'key' => env('GROQ_API_KEY'),
        'model' => env('GROQ_MODEL', 'openai/gpt-oss-20b'),
    ],

];
