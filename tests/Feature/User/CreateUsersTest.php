<?php

declare(strict_types=1);

use App\Enums\RoleEnum;
use App\Models\User;

use function Pest\Laravel\actingAs;

test('Only Admin users can access the create user screen', function (RoleEnum $role) {
    $user = User::factory()->create()->addRole($role);

    $response = actingAs($user)->get(route('users.create'));

    if ($role === RoleEnum::ADMIN) {
        $response->assertOk();
    } else {
        $response->assertForbidden();
    }
})->with('roles');

test('Only Admin users can store a new user', function (RoleEnum $role) {
    $user = User::factory()->create()->addRole($role);

    $response = actingAs($user)->post(route('users.store'), [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'role' => RoleEnum::ADMIN->value,
    ]);

    if ($role === RoleEnum::ADMIN) {
        $response->assertRedirect();
    } else {
        $response->assertForbidden();
    }
})->with('roles');

test('An user can be created', function () {
    $user = User::factory()->create()->addRole(RoleEnum::ADMIN);
    $userData = [
        'name' => 'Test User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'role' => RoleEnum::ADMIN->value,
    ];

    actingAs($user)->post(route('users.store'), $userData);

    $this->assertDatabaseHas('users', [
        'name' => $userData['name'],
        'email' => $userData['email'],
        'dni' => $userData['dni'],
    ]);
});
