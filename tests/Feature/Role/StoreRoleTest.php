<?php

declare(strict_types=1);

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;

it('creates a role with valid data', function () {

    $user = User::factory()->create();
    $user->givePermission('roles.create');
    $permissionNames = Permission::pluck('name')->toArray();

    $response = $this->actingAs($user)->post(route('roles.store'), [
        'name' => 'TestRole',
        'permissions' => $permissionNames,
    ]);

    $response->assertRedirect();

    $role = Role::where('name', 'testrole')->first();
    expect($role)->not->toBeNull();
    sort($permissionNames);
    $dbPermissions = $role->permissions->pluck('name')->toArray();
    sort($dbPermissions);
    expect($dbPermissions)->toEqual($permissionNames);
});

it('fails to create role with missing name', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.create');

    $response = $this->actingAs($user)->post('/roles', [
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertSessionHasErrors('name');
});

it('fails to create role with duplicate name', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.create');

    Role::factory()->create(['name' => 'DuplicateRole']);

    $response = $this->actingAs($user)->post('/roles', [
        'name' => 'DuplicateRole',
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertSessionHasErrors('name');
});

it('fails to create role with no permissions', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.create');

    $response = $this->actingAs($user)->post('/roles', [
        'name' => 'NoPermissionsRole',
    ]);

    $response->assertSessionHasErrors('permissions');
});

it('fails to create role with invalid permissions', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.create');

    $response = $this->actingAs($user)->post('/roles', [
        'name' => 'InvalidPermissionsRole',
        'permissions' => ['nonexistent.permission'],
    ]);

    $response->assertSessionHasErrors('permissions.0');
});

it('redirects guest to login', function () {

    $response = $this->post('/roles', [
        'name' => 'TestRole',
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertRedirect('/login');
});

it('forbids user without permission', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/roles', [
        'name' => 'TestRole',
        'permissions' => Permission::pluck('name')->toArray(),
    ]);

    $response->assertForbidden();
});
