<?php

declare(strict_types=1);

use App\Models\User;
use Inertia\Testing\AssertableInertia;

it('shows create role page for user with permission', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.create');

    $response = $this->actingAs($user)->get(route('roles.create'));

    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page->component('roles/roles-create'));
});

it('redirects guest to login', function () {
    $response = $this->get(route('roles.create'));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('roles.create'));

    $response->assertForbidden();
});
