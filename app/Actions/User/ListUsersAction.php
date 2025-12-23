<?php

declare(strict_types=1);

namespace App\Actions\User;

use App\DataTransferObjects\FilterSortPaginateParameters;
use App\Filters\UserFilter;
use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;

class ListUsersAction
{
    /**
     * Create a new class instance.
     */
    public function handle(FilterSortPaginateParameters $dto): LengthAwarePaginator
    {
        $query = User::query()->with('roles');

        $query = UserFilter::fromArray($dto->filters)->filter($query);

        match ($dto->sort->sortField) {
            'email' => $query->orderBy('email', $dto->sort->sortDirection),
            'dni' => $query->orderBy('dni', $dto->sort->sortDirection),
            'created_at' => $query->orderBy('created_at', $dto->sort->sortDirection),
            'roles' => $query->leftJoin('model_has_roles', 'users.id', '=', 'model_has_roles.model_id')
                ->leftJoin('roles', 'model_has_roles.role_id', '=', 'roles.id')
                ->orderBy('roles.display_name', $dto->sort->sortDirection)
                ->select('users.*'),
            default => $query->orderBy('name', $dto->sort->sortDirection)
        };

        return $query->paginate($dto->perPage)
            ->through(function (User $user) {
                $user->append(['avatar']);

                return $user;
            })
            ->withQueryString();
    }
}
