<?php

declare(strict_types=1);

namespace App\Actions\Role;

use App\Models\Role;
use Illuminate\Pagination\LengthAwarePaginator;

class ListRolesAction
{
    public function handle(): LengthAwarePaginator
    {
        return Role::with('permissions:id,display_name')
            ->withCount('users')
            ->paginate()
            ->withQueryString();
    }
}
