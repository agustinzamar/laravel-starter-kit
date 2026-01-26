<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use InvalidArgumentException;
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

            $slug = Str::slug($data['name']);

            if (Role::where('name', $slug)->where('id', '!=', $role->id)->exists()) {
                throw new InvalidArgumentException('Role with the same name already exists.');
            }

            $role->update([
                'display_name' => $data['name'],
                'name' => $slug,
            ]);

            $role->syncPermissions($data['permissions']);
        });
    }
}
