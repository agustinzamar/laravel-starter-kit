<?php

declare(strict_types=1);

namespace App\DataTransferObjects;

readonly class PaginationParameters
{
    public function __construct(
        private int $pageNum,
        private int $perPage
    ) {}
}
