<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use Illuminate\Support\Facades\DB;
use Throwable;

class DeleteRoleAction
{
    /**
     * @throws Throwable
     */
    public function handle(Role $role): void
    {
        DB::transaction(function () use ($role) {
            $role->delete();
        });
    }
}
