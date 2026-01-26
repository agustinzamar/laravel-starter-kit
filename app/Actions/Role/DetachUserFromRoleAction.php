<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use App\Models\User;
use DB;
use Throwable;

class DetachUserFromRoleAction
{
    /**
     * @throws Throwable
     */
    public function handle(Role $role, User $user): User
    {
        return DB::transaction(function () use ($user, $role) {
            $user->removeRole($role);

            return $user->refresh();
        });
    }
}
