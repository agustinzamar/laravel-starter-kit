<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use App\Models\User;
use DB;
use Throwable;

class AttachUserToRoleAction
{
    /**
     * @throws Throwable
     */
    public function handle(Role $role, User $user): User
    {
        return DB::transaction(function () use ($user, $role) {
            $user->addRole($role);

            return $user->refresh();
        });
    }
}
