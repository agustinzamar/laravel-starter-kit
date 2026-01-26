<?php

declare(strict_types=1);

use App\Http\Controllers\Auth\NotificationsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Role\RoleController;
use App\Http\Controllers\Role\UserRoleController;
use App\Http\Controllers\User\AvatarController;
use App\Http\Controllers\User\UserController;
use Illuminate\Support\Facades\Route;

// Added

Route::middleware(['auth'])->group(function () {
    Route::get('', DashboardController::class)->name('dashboard');
    Route::post('avatar/{user?}', AvatarController::class)->name('avatar.update');
    Route::delete('notifications/{notification?}', NotificationsController::class)->name('notifications.destroy');

    /* ---------- [ Employees ] ---------- */
    Route::resource('users', UserController::class)
        ->withTrashed(['edit'])
        ->except(['show']);
    Route::post('users/{user}/restore', [UserController::class, 'restore'])
        ->withTrashed()
        ->name('users.restore');

    /* ---------- [ Roles ] ---------- */
    Route::resource('roles', RoleController::class)
        ->except(['show']);
    Route::post('roles/{role}/users/{user}', [UserRoleController::class, 'attach'])->name('roles.users.attach');
    Route::delete('roles/{role}/users/{user}', [UserRoleController::class, 'detach'])->name('roles.users.detach');
});

require __DIR__.'/auth.php';
require __DIR__.'/profile.php';
