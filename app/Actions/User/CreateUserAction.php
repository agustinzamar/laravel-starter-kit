<?php

declare(strict_types=1);

namespace App\Actions\User;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class CreateUserAction
{
    public function handle(array $userData): User
    {
        $role = $userData['role'] ?? null;

        // Set password as DNI and hash it manually
        $userData['password'] = Hash::make($userData['dni']);

        // Remove role from user data as it's not a User model field
        unset($userData['role']);

        $user = User::create($userData);

        // Assign role if provided
        if ($role) {
            $user->addRole($role);
        }

        return $user;
    }
}
