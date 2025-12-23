<?php

declare(strict_types=1);

namespace App\DataTransferObjects;

readonly class SortParameters
{
    public const string DIRECTION_ASC = 'asc';

    public const string DIRECTION_DESC = 'desc';

    public function __construct(
        public string $sortField = 'id',
        public string $sortDirection = self::DIRECTION_ASC
    ) {}
}
