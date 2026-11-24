<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Mistral AI
    |--------------------------------------------------------------------------
    |
    | Credentials used by the StayAssistant agent to reach the Mistral
    | chat completion API.
    |
    */

    'mistral' => [
        'key' => env('MISTRAL_API_KEY'),
        'model' => env('MISTRAL_MODEL', 'mistral-small-latest'),
    ],

];
