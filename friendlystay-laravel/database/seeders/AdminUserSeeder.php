<?php

namespace Database\Seeders;

use App\Models\AdminUser;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds for Admin Users.
     */
    public function run(): void
    {
        AdminUser::updateOrCreate(
            ['username' => 'friendlystay'],
            ['password_hash' => Hash::make('Welcome@12')]
        );
    }
}
