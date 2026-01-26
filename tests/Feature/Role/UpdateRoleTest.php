<?php

declare(strict_types=1);

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;

it('updates a role with valid data', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.update');
    $role = Role::factory()->create(['name' => 'UpdateRole']);

    $permissions = Permission::pluck('name')->toArray();
    $response = $this->actingAs($user)->put(route('roles.update', $role->id), [
        'name' => 'UpdatedRole',
        'permissions' => $permissions,
    ]);

    $response->assertRedirect();
    $role->refresh();
    expect($role->display_name)->toBe('UpdatedRole');
    expect($role->name)->toBe('updatedrole');
    sort($permissions);
    $dbPermissions = $role->permissions->pluck('name')->toArray();
    sort($dbPermissions);
    expect($dbPermissions)->toEqual($permissions);
});

it('fails to update role with missing name', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.update');
    $role = Role::factory()->create(['name' => 'UpdateRole']);

    $response = $this->actingAs($user)->put(route('roles.update', $role->id), [
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertSessionHasErrors('name');
});

it('404s for non-existent role', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.update');

    $response = $this->actingAs($user)->put(route('roles.update', 99999), [
        'name' => 'UpdatedRole',
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertNotFound();
});

it('redirects guest to login', function () {
    $role = Role::factory()->create(['name' => 'UpdateRole']);

    $response = $this->put(route('roles.update', $role->id), [
        'name' => 'UpdatedRole',
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertRedirect('/login');
});

it('forbids user without permission', function () {
    $user = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdateRole']);

    $response = $this->actingAs($user)->put(route('roles.update', $role->id), [
        'name' => 'UpdatedRole',
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertForbidden();
});
