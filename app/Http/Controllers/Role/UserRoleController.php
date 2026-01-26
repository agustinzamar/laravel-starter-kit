<?php

declare(strict_types=1);

namespace App\Http\Controllers\Role;

use App\Actions\Role\AttachUserToRoleAction;
use App\Actions\Role\DetachUserFromRoleAction;
use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Log;
use Throwable;

class UserRoleController extends Controller
{
    public function attach(Role $role, User $user, AttachUserToRoleAction $action)
    {
        Gate::authorize('update', $user);

        try {
            $action->handle($role, $user);

            return back()->withSuccessMessage('Rol asignado al usuario');
        } catch (Throwable $e) {
            Log::error('Error assigning role to user: '.$e->getMessage(), [
                'exception' => $e,
                'role_id' => $role->id,
                'user_id' => $user->id,
            ]);

            return back()->withErrorMessage('Error al asignar rol al usuario');
        }
    }

    public function detach(Role $role, User $user, DetachUserFromRoleAction $action)
    {
        Gate::authorize('update', $user);

        try {
            $action->handle($role, $user);

            return back()->withSuccessMessage('Rol removido del usuario');
        } catch (Throwable $e) {
            Log::error('Error removing role from user: '.$e->getMessage(), [
                'exception' => $e,
                'role_id' => $role->id,
                'user_id' => $user->id,
            ]);

            return back()->withErrorMessage('Error al remover rol del usuario');
        }
    }
}
