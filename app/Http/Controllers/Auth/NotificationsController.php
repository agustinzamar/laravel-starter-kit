<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Log;
use Throwable;

class NotificationsController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(?string $id = null): RedirectResponse
    {

        try {

            $notifications = auth()->user()->unreadNotifications();
            if ($id) {
                $notifications->findOrFail($id)->markAsRead();
            } else {
                $notifications->get()->markAsRead();
            }

            return back();

        } catch (Throwable $e) {

            Log::error('Error marking notifications as read: '.$e->getMessage(), [
                'user_id' => auth()->id(),
                'notification_id' => $id,
            ]);

            return back()->withErrorMessage('Lo sentimos, ocurrió un error. Por favor, inténtalo de nuevo más tarde.');

        }

    }
}
