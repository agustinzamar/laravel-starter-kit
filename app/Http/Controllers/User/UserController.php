<?php

declare(strict_types=1);

namespace App\Http\Controllers\User;

use App\Actions\User\CreateUserAction;
use App\Actions\User\ListUsersAction;
use App\Actions\User\UpdateUserAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\User\ListUsersRequest;
use App\Http\Requests\User\StoreUserRequest;
use App\Http\Requests\User\UpdateUserRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Throwable;

class UserController extends Controller
{
    public function index(ListUsersRequest $request, ListUsersAction $listUsersAction)
    {
        Gate::authorize('viewAny', User::class);

        return inertia('users/users-list', [
            'users' => Inertia::defer(fn () => $listUsersAction->handle($request->getFilterSortPaginateDto())),
        ]);
    }

    public function create()
    {
        Gate::authorize('create', User::class);

        return inertia('users/users-create', [
            'roles' => Role::select(['name', 'display_name'])->get(),
        ]);
    }

    public function store(StoreUserRequest $request, CreateUserAction $createUserAction)
    {
        Gate::authorize('create', User::class);

        try {
            $user = $createUserAction->handle($request->validated());

            return to_route('users.edit', $user)->withSuccessMessage('Usuario creado correctamente');
        } catch (Throwable $e) {
            Log::error('Error creating user: '.$e->getMessage(), [
                'exception' => $e,
                'request' => $request->all(),
            ]);

            return back()->withErrorMessage('Error al crear usuario');
        }
    }

    public function edit(User $user)
    {
        Gate::authorize('update', $user);

        return inertia('users/users-edit', [
            'user' => $user->append('avatar')->load('roles'),
            'roles' => Role::select(['name', 'display_name'])->get(),
        ]);
    }

    public function update(UpdateUserRequest $request, User $user, UpdateUserAction $updateUserAction)
    {
        Gate::authorize('update', $user);

        try {
            $updateUserAction->handle($user, $request->validated());

            return back()->withSuccessMessage('Datos actualizados correctamente');
        } catch (Throwable $e) {
            Log::error('Error updating user: '.$e->getMessage(), [
                'exception' => $e,
                'request' => $request->all(),
            ]);

            return redirect()->back()->withErrorMessage('Error al guardar los cambios');
        }
    }

    public function destroy(User $user)
    {
        Gate::authorize('delete', $user);

        try {
            $user->delete();

            return back()->withSuccessMessage('Usuario eliminado correctamente');
        } catch (Throwable $e) {
            Log::error('Error eliminating user: '.$e->getMessage(), [
                'exception' => $e,
            ]);

            return back()->withErrorMessage('Error al eliminar el usuario');
        }
    }

    public function restore(User $user)
    {
        Gate::authorize('restore', $user);

        try {
            $user->restore();

            return back()->withSuccessMessage('Usuario restaurado correctamente');
        } catch (Throwable $e) {
            Log::error('Error restoring user: '.$e->getMessage(), [
                'exception' => $e,
                'user_id' => $user->id,
            ]);

            return back()->withErrorMessage('Error al restaurar el usuario');
        }
    }
}
