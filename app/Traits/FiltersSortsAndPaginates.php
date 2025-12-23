<?php

declare(strict_types=1);

namespace App\Traits;

use App\DataTransferObjects\FilterSortPaginateParameters;
use App\DataTransferObjects\SortParameters;

trait FiltersSortsAndPaginates
{
    public const array VALID_PER_PAGE_OPTIONS = [15, 25, 50, 100];

    protected string $defaultSortField = 'id';

    protected string $defaultSortDirection = SortParameters::DIRECTION_ASC;

    protected int $defaultPerPage = 15;

    public function getFilterSortPaginateDto(): FilterSortPaginateParameters
    {
        return new FilterSortPaginateParameters(
            $this->getPerPage(),
            $this->input('filters', []),
            $this->getSortParams(),
        );
    }

    protected function baseRules(): array
    {
        return array_merge(
            $this->paginationRules(),
            $this->sortRules(),
            ['filters' => 'array']
        );
    }

    // ---------- Pagination Functions ----------

    protected function paginationRules(): array
    {
        return [
            'page' => 'nullable|integer|min:1',
            'per_page' => 'nullable',
        ];
    }

    private function getPerPage(): int
    {
        $perPage = $this->integer('per_page', $this->defaultPerPage);

        return in_array($perPage, self::VALID_PER_PAGE_OPTIONS)
            ? $perPage
            : $this->defaultPerPage;
    }

    // ---------- Sort Functions ----------
    public function getSortParams(): ?SortParameters
    {
        $sortField = $this->input('sort.field', $this->defaultSortField);
        $sortDirection = $this->input('sort.direction', $this->defaultSortDirection);

        return new SortParameters($sortField, $sortDirection);
    }

    protected function sortRules(): array
    {
        return [
            'sort.field' => ['required_with:sort.direction'],
            'sort.direction' => ['required_with:sort.field', 'in:asc,desc'],
        ];
    }
}
