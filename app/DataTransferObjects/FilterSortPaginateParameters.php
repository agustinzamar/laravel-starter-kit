<?php

declare(strict_types=1);

namespace App\DataTransferObjects;

readonly class FilterSortPaginateParameters
{
    public const int DEFAULT_PER_PAGE = 10;

    public const string DEFAULT_SORT = 'id';

    public const string DEFAULT_SORT_DIRECTION = 'asc';

    public const array DEFAULT_FILTERS = [];

    public function __construct(
        public int $perPage = self::DEFAULT_PER_PAGE,
        public array $filters = self::DEFAULT_FILTERS,
        public SortParameters $sort = new SortParameters(self::DEFAULT_SORT, self::DEFAULT_SORT_DIRECTION),
    ) {}
}
