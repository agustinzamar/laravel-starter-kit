<?php

declare(strict_types=1);

use App\Models\Role;
use App\Models\User;

it('shows edit user page for user with permission', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->get(route('users.edit', $targetUser));

    $response->assertOk();
});

it('redirects guest to login when accessing edit user screen', function () {
    $targetUser = User::factory()->create();

    $response = $this->get(route('users.edit', $targetUser));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when accessing edit user screen', function () {
    $actor = User::factory()->create();
    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->get(route('users.edit', $targetUser));

    $response->assertForbidden();
});

it('updates a user when actor has permission', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $userData = [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ];

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), $userData);

    $response->assertRedirect();

    $this->assertDatabaseHas('users', [
        'id' => $targetUser->id,
        'name' => $userData['name'],
        'email' => $userData['email'],
        'dni' => $userData['dni'],
    ]);

    $targetUser->refresh();
    expect($targetUser->hasRole($role->name))->toBeTrue();
});

it('redirects guest to login when attempting to update user', function () {
    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when attempting to update user', function () {
    $actor = User::factory()->create();
    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertForbidden();
});

it('fails to update user with missing name', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('name');
});

it('fails to update user with missing email', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('email');
});

it('fails to update user with missing dni', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('dni');
});

it('fails to update user with duplicate email', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $existingUser = User::factory()->create();
    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => $existingUser->email,
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('email');
});

it('fails to update user with duplicate dni', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $existingUser = User::factory()->create();
    $targetUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'UpdatedRole']);

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => $existingUser->dni,
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('dni');
});

it('fails to update user with no roles', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
    ]);

    $response->assertSessionHasErrors('roles');
});

it('fails to update user with empty roles array', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [],
    ]);

    $response->assertSessionHasErrors('roles');
});

it('fails to update user with invalid role name', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => ['nonexistent-role'],
    ]);

    $response->assertSessionHasErrors('roles.0');
});

it('updates user with multiple roles', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $targetUser = User::factory()->create();
    $role1 = Role::factory()->create(['name' => 'Role1']);
    $role2 = Role::factory()->create(['name' => 'Role2']);

    $userData = [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role1->name, $role2->name],
    ];

    $response = $this->actingAs($actor)->put(route('users.update', $targetUser), $userData);

    $response->assertRedirect();

    $targetUser->refresh();
    expect($targetUser->hasRole($role1->name))->toBeTrue();
    expect($targetUser->hasRole($role2->name))->toBeTrue();
});
