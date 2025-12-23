<?php

declare(strict_types=1);

namespace App\Enums;

enum RoleEnum: string
{
    case ADMIN = 'admin';

    public function getId(): int
    {
        return 1;
    }

    public function getDisplayName(): string
    {
        return 'Administrador';
    }
}
