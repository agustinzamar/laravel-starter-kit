<?php

declare(strict_types=1);

namespace App\Http\Controllers\Role;

use App\Actions\Role\CreateRoleAction;
use App\Actions\Role\DeleteRoleAction;
use App\Actions\Role\ListRolesAction;
use App\Actions\Role\UpdateRoleAction;
use App\Enums\PermissionEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\Role\StoreRoleRequest;
use App\Http\Requests\Role\UpdateRoleRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Throwable;

class RoleController extends Controller
{
    public function index(ListRolesAction $listRolesAction)
    {
        Gate::authorize('viewAny', Role::class);

        return inertia('roles/roles-list', [
            'roles' => Inertia::defer(fn () => $listRolesAction->handle()),
        ]);
    }

    public function create()
    {
        Gate::authorize('create', Role::class);

        return inertia('roles/roles-create', [
            'permissions' => PermissionEnum::groupedByEntity(),
        ]);
    }

    public function store(StoreRoleRequest $request, CreateRoleAction $createRoleAction)
    {
        Gate::authorize('create', Role::class);

        try {
            $role = $createRoleAction->handle($request->validated());

            return to_route('roles.edit', $role)->withSuccessMessage('Rol creado correctamente');
        } catch (Throwable $e) {
            Log::error('Error creating role: '.$e->getMessage(), [
                'exception' => $e,
                'request' => $request->all(),
            ]);

            return back()->withErrorMessage('Error al crear rol');
        }
    }

    public function edit(Role $role)
    {
        Gate::authorize('update', $role);

        return inertia('roles/roles-edit', [
            'role' => $role->load('permissions'),
            'permissions' => PermissionEnum::groupedByEntity(),
            'users' => Inertia::defer(fn () => User::query()
                ->whereHasRole($role->name)
                ->select(['id', 'name', 'email'])
                ->get()
                ->each(fn (User $user) => tap($user)->append('avatar'))
            ),
            'availableUsers' => Inertia::optional(fn () => User::query()
                ->where('name', 'like', '%'.request('search').'%')
                ->select(['id', 'name', 'email'])
                ->limit(100)
                ->get()
            ),
        ]);
    }

    public function update(UpdateRoleRequest $request, Role $role, UpdateRoleAction $updateRoleAction)
    {
        Gate::authorize('update', $role);

        try {
            $updateRoleAction->handle($role, $request->validated());

            return back()->withSuccessMessage('Rol actualizado correctamente');
        } catch (Throwable $e) {
            Log::error('Error updating role: '.$e->getMessage(), [
                'exception' => $e,
                'request' => $request->all(),
            ]);

            return back()->withErrorMessage('Error al actualizar rol');
        }
    }

    public function destroy(Role $role, DeleteRoleAction $deleteRoleAction)
    {
        Gate::authorize('delete', $role);

        try {
            $deleteRoleAction->handle($role);

            return to_route('roles.index')->withSuccessMessage('Rol eliminado correctamente');
        } catch (Throwable $e) {
            Log::error('Error deleting role: '.$e->getMessage(), [
                'exception' => $e,
            ]);

            return back()->withErrorMessage('Error al eliminar rol');
        }
    }
}
