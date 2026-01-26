<?php

declare(strict_types=1);

use App\Models\Role;
use App\Models\User;
use Inertia\Testing\AssertableInertia;

it('shows edit page for existing role', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.update');
    $role = Role::factory()->create(['name' => 'EditRole']);

    $response = $this->actingAs($user)->get(route('roles.edit', $role->id));

    $response->assertOk();

    $response->assertInertia(fn (AssertableInertia $page) => $page->component('roles/roles-edit'));
});

it('404s for non-existent role', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.update');

    $response = $this->actingAs($user)->get(route('roles.edit', 99999));

    $response->assertNotFound();
});

it('redirects guest to login', function () {
    $role = Role::factory()->create(['name' => 'EditRole']);

    $response = $this->get(route('roles.edit', $role->id));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission', function () {
    $user = User::factory()->create();
    $role = Role::factory()->create(['name' => 'EditRole']);

    $response = $this->actingAs($user)->get(route('roles.edit', $role->id));

    $response->assertForbidden();
});
