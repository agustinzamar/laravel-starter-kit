<?php

declare(strict_types=1);

namespace App\Traits;

trait EnumToCSV
{
    public static function toCsv(): string
    {
        return collect(self::cases())
            ->map(fn ($case) => $case->value)
            ->implode(',');
    }
}
