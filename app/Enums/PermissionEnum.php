<?php

declare(strict_types=1);

namespace App\Enums;

enum PermissionEnum: string
{
    /* ---------- [ Users ] ---------- */
    case UsersView = 'users.view';
    case UsersCreate = 'users.create';
    case UsersUpdate = 'users.update';
    case UsersDelete = 'users.delete';
    case UsersRestore = 'users.restore';

    /* ---------- [ Roles ] ---------- */
    case RolesView = 'roles.view';
    case RolesCreate = 'roles.create';
    case RolesUpdate = 'roles.update';
    case RolesDelete = 'roles.delete';

    public function displayName(): string
    {
        return match ($this) {
            self::UsersView => 'Ver Usuarios',
            self::UsersCreate => 'Crear Usuarios',
            self::UsersUpdate => 'Editar Usuarios',
            self::UsersDelete => 'Eliminar Usuarios',
            self::UsersRestore => 'Restaurar Usuarios',
            self::RolesView => 'Ver Roles',
            self::RolesCreate => 'Crear Roles',
            self::RolesUpdate => 'Editar Roles',
            self::RolesDelete => 'Eliminar Roles',
        };
    }

    public function entity(): string
    {
        return match ($this) {
            self::UsersView,
            self::UsersCreate,
            self::UsersUpdate,
            self::UsersDelete,
            self::UsersRestore => 'users',

            self::RolesView,
            self::RolesCreate,
            self::RolesUpdate,
            self::RolesDelete => 'roles',
        };
    }

    public function entityDisplayName(): string
    {
        return match ($this->entity()) {
            'users' => 'Usuarios',
            'roles' => 'Roles',
            default => ucfirst($this->entity()),
        };
    }

    public static function groupedByEntity(): array
    {
        $grouped = [];

        foreach (self::cases() as $permission) {
            $entity = $permission->entity();

            if (! isset($grouped[$entity])) {
                $grouped[$entity] = [
                    'name' => $entity,
                    'display_name' => $permission->entityDisplayName(),
                    'permissions' => [],
                ];
            }

            $grouped[$entity]['permissions'][] = [
                'value' => $permission->value,
                'name' => $permission->name,
                'display_name' => $permission->displayName(),
            ];
        }

        return array_values($grouped);
    }
}
