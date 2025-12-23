<?php

declare(strict_types=1);

use App\Http\Controllers\Auth\NotificationsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\User\AvatarController;
use App\Http\Controllers\User\UserController;
use Illuminate\Support\Facades\Route;

// Added

Route::middleware(['auth'])->group(function () {
    Route::get('', DashboardController::class)->name('dashboard');
    Route::post('avatar/{user}/update', AvatarController::class)->name('avatar.update');
    Route::delete('notifications/{notification?}', NotificationsController::class)->name('notifications.destroy');

    /* ---------- [ Employees ] ---------- */
    Route::resource('users', UserController::class)
        ->withTrashed(['edit'])
        ->except(['show']);
    Route::post('users/{user}/restore', [UserController::class, 'restore'])
        ->withTrashed()
        ->name('users.restore');
});

require __DIR__.'/auth.php';
