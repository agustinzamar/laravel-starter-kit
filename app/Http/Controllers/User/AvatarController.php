<?php

declare(strict_types=1);

namespace App\Http\Controllers\User;

use App\Enums\RoleEnum;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Log;
use Throwable;

final class AvatarController extends Controller
{
    public function __invoke(Request $request, User $user)
    {
        // If the user is not an admin, they can only update their own avatar
        abort_if(! auth()->user()->hasRole(RoleEnum::ADMIN) && $user->id !== auth()->id(), 403);

        $request->validate([
            'avatar' => 'required|mimes:jpeg,png,jpg,svg,avif,webp|max:5128', // 5MB max
        ]);

        try {
            $user->addMediaFromRequest('avatar')->toMediaCollection('avatar');

            return back()->withSuccessMessage('Foto de perfil actualizada correctamente');
        } catch (Throwable $exception) {
            Log::error('Error storing user avatar', [
                'exception' => $exception,
                'request' => $request->all(),
            ]);

            return back()->withErrorMessage('Lo sentimos, algo falló al guardar la imagen');
        }

    }
}
