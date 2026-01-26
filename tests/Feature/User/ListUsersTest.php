<?php

declare(strict_types=1);

use App\Models\User;

it('shows users list for user with permission', function () {
    $user = User::factory()->create();
    $user->givePermission('users.view');

    $response = $this->actingAs($user)->get(route('users.index'));

    $response->assertOk();
});

it('redirects guest to login when accessing users list', function () {
    $response = $this->get(route('users.index'));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when accessing users list', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('users.index'));

    $response->assertForbidden();
});
