<?php

declare(strict_types=1);

namespace App\Actions\User;

use App\Models\User;

class UpdateUserAction
{
    public function handle(User $user, array $userData): User
    {
        $roles = $userData['roles'] ?? [];

        // Remove roles from user data as it's not a User model field
        unset($userData['roles']);

        // Update user data
        $user->update($userData);

        // Handle roles assignment if provided
        if (! empty($roles)) {
            $user->syncRoles($roles);
        }

        return $user->refresh();
    }
}
