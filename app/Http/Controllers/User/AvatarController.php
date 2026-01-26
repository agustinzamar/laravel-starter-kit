<?php

declare(strict_types=1);

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Log;
use Throwable;

final class AvatarController extends Controller
{
    public function __invoke(Request $request)
    {
        $request->validate([
            'avatar' => 'required|mimes:jpeg,png,jpg,svg,avif,webp|max:5128', // 5MB max
        ]);

        try {
            auth()->user()->addMediaFromRequest('avatar')->toMediaCollection('avatar');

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
