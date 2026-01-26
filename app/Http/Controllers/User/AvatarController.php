<?php

declare(strict_types=1);

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Log;
use Throwable;

final class AvatarController extends Controller
{
    public function __invoke(Request $request, ?User $user = null)
    {
        $request->validate([
            'avatar' => 'required|mimes:jpeg,png,jpg,svg,avif,webp|max:5128', // 5MB max
        ]);

        // Target user defaults to the authenticated user
        $targetUser = $user ?? $request->user();

        // Authorize: allow updating other users only when actor can update users
        if ($targetUser->id !== $request->user()->id) {
            if (! $request->user()->can('update', $targetUser)) {
                abort(403);
            }
        }

        try {
            $targetUser->addMediaFromRequest('avatar')->toMediaCollection('avatar');

            return back()->withSuccessMessage('Foto de perfil actualizada correctamente');
        } catch (Throwable $exception) {
            Log::error('Error storing user avatar', [
                'exception' => $exception,
                'request' => $request->all(),
                'target_user_id' => $targetUser->id,
            ]);

            return back()->withErrorMessage('Lo sentimos, algo falló al guardar la imagen');
        }

    }
}
