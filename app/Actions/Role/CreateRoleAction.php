<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use Illuminate\Support\Facades\DB;
use Throwable;

class CreateRoleAction
{
    /**
     * @param  array{ name: string, permissions: array<string> }  $data
     *
     * @throws Throwable
     */
    public function handle(array $data): Role
    {
        return DB::transaction(function () use ($data) {
            $role = Role::create([
                'name' => $data['name'],
            ]);

            $role->syncPermissions($data['permissions']);

            return $role;
        });
    }
}
