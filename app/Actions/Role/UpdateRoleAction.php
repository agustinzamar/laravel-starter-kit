<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use Illuminate\Support\Facades\DB;
use Throwable;

class UpdateRoleAction
{
    /**
     * @param  array{ name: string, permissions: array<string> }  $data
     *
     * @throws Throwable
     */
    public function handle(Role $role, array $data): void
    {
        DB::transaction(function () use ($role, $data) {
            $role->update([
                'name' => $data['name'],
            ]);

            $role->syncPermissions($data['permissions']);
        });
    }
}
