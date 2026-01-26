<?php

declare(strict_types=1);

namespace App\Actions\User;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class CreateUserAction
{
    public function handle(array $userData): User
    {
        $roles = $userData['roles'] ?? [];

        // Set password as DNI and hash it manually
        $userData['password'] = Hash::make($userData['dni']);

        // Remove roles from user data as it's not a User model field
        unset($userData['roles']);

        $user = User::create($userData);

        // Assign roles if provided
        if (! empty($roles)) {
            $user->syncRoles($roles);
        }

        return $user;
    }
}
