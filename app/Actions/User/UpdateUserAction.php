<?php

declare(strict_types=1);

namespace App\Actions\User;

use App\Models\User;

class UpdateUserAction
{
    public function handle(User $user, array $userData): User
    {
        $role = $userData['role'] ?? null;

        // Remove role from user data as it's not a User model field
        unset($userData['role']);

        // Update user data
        $user->update($userData);

        // Handle role assignment if provided
        if ($role) {
            $user->syncRoles([$role]);
        }

        return $user->refresh();
    }
}
