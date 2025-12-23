<?php

declare(strict_types=1);

namespace App\Filters\Common;

use App\Enums\Filters\StatusFilterEnum;
use Illuminate\Database\Eloquent\Builder;
use InvalidArgumentException;

class StatusFilter
{
    public function apply(Builder $builder, StatusFilterEnum|string|null $status): Builder
    {
        if (! $status) {
            return $builder;
        }

        $status = $status instanceof StatusFilterEnum ? $status : StatusFilterEnum::tryFrom($status);

        if (! $status) {
            throw new InvalidArgumentException('Invalid status filter value');
        }

        return match ($status) {
            StatusFilterEnum::ACTIVE => $builder->withoutTrashed(),
            StatusFilterEnum::INACTIVE => $builder->onlyTrashed(),
            StatusFilterEnum::ALL => $builder->withTrashed(),
        };
    }
}
