<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;
use Str;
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
            $slug = Str::slug($data['name']);

            if (Role::where('name', $slug)->exists()) {
                throw new InvalidArgumentException('Role with the same name already exists.');
            }

            $role = Role::create([
                'display_name' => $data['name'],
                'name' => $slug,
            ]);

            $role->syncPermissions($data['permissions']);

            return $role;
        });
    }
}
