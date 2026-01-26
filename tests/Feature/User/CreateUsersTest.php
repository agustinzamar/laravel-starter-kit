<?php

declare(strict_types=1);

use App\Models\Role;
use App\Models\User;

it('shows create user page for user with permission', function () {
    $user = User::factory()->create();
    $user->givePermission('users.create');

    $response = $this->actingAs($user)->get(route('users.create'));

    $response->assertOk();
});

it('redirects guest to login when accessing create user screen', function () {
    $response = $this->get(route('users.create'));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when accessing create user screen', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('users.create'));

    $response->assertForbidden();
});

it('stores a new user when actor has permission', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $role = Role::factory()->create(['name' => 'TestRole']);
    $userData = [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ];

    $response = $this->actingAs($actor)->post(route('users.store'), $userData);

    $response->assertRedirect();

    $this->assertDatabaseHas('users', [
        'name' => $userData['name'],
        'email' => $userData['email'],
        'dni' => $userData['dni'],
    ]);

    $user = User::where('email', $userData['email'])->first();
    expect($user->hasRole($role->name))->toBeTrue();
});

it('redirects guest to login when attempting to store user', function () {
    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when attempting to store user', function () {
    $actor = User::factory()->create();

    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertForbidden();
});

it('fails to create user with missing name', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('name');
});

it('fails to create user with missing email', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('email');
});

it('fails to create user with missing dni', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('dni');
});

it('fails to create user with duplicate email', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $existingUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => $existingUser->email,
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('email');
});

it('fails to create user with duplicate dni', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $existingUser = User::factory()->create();
    $role = Role::factory()->create(['name' => 'TestRole']);

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => $existingUser->dni,
        'roles' => [$role->name],
    ]);

    $response->assertSessionHasErrors('dni');
});

it('fails to create user with no roles', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
    ]);

    $response->assertSessionHasErrors('roles');
});

it('fails to create user with empty roles array', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [],
    ]);

    $response->assertSessionHasErrors('roles');
});

it('fails to create user with invalid role name', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $response = $this->actingAs($actor)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => ['nonexistent-role'],
    ]);

    $response->assertSessionHasErrors('roles.0');
});

it('creates user with multiple roles', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.create');

    $role1 = Role::factory()->create(['name' => 'Role1']);
    $role2 = Role::factory()->create(['name' => 'Role2']);

    $userData = [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'roles' => [$role1->name, $role2->name],
    ];

    $response = $this->actingAs($actor)->post(route('users.store'), $userData);

    $response->assertRedirect();

    $user = User::where('email', $userData['email'])->first();
    expect($user->hasRole($role1->name))->toBeTrue();
    expect($user->hasRole($role2->name))->toBeTrue();
});
