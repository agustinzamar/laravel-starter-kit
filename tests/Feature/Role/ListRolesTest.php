<?php

declare(strict_types=1);

use App\Models\Role;
use App\Models\User;
use Inertia\Testing\AssertableInertia;

it('shows all roles for user with permission', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.view');
    Role::factory()->createMany([
        ['name' => 'RoleOne'],
        ['name' => 'RoleTwo'],
    ]);

    $response = $this->actingAs($user)->get(route('roles.index'));

    $response->assertOk();
    $response->assertInertia(fn (AssertableInertia $page) => $page
        ->component('roles/roles-list')
        ->loadDeferredProps(function (AssertableInertia $page) {
            $page->has('roles')
                ->has('roles.data', 3); // 2 Created + Default Admin Role
        })
    );
});

it('redirects guest to login', function () {
    $response = $this->get(route('roles.index'));
    $response->assertRedirectToRoute('login');
});

it('forbids user without permission', function () {
    $user = User::factory()->create();
    $role = Role::factory()->create(['name' => 'ListRole']);

    $response = $this->actingAs($user)->get(route('roles.index'));

    $response->assertForbidden();
});
