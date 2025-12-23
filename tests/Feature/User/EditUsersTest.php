<?php

declare(strict_types=1);

use App\Enums\RoleEnum;
use App\Models\User;

use function Pest\Laravel\actingAs;

test('Only Admin users can access the edit user screen', function (RoleEnum $role) {
    $user = User::factory()->create()->addRole($role);
    $targetUser = User::factory()->create();

    $response = actingAs($user)->get(route('users.edit', $targetUser));

    if ($role === RoleEnum::ADMIN) {
        $response->assertOk();
    } else {
        $response->assertForbidden();
    }
})->with('roles');

test('Only Admin users can update a user', function (RoleEnum $role) {
    $user = User::factory()->create()->addRole($role);
    $targetUser = User::factory()->create();

    $response = actingAs($user)->put(route('users.update', $targetUser), [
        'name' => 'Updated User',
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

test('A user can be updated', function () {
    $user = User::factory()->create()->addRole(RoleEnum::ADMIN);
    $targetUser = User::factory()->create();
    $userData = [
        'name' => 'Updated User',
        'email' => fake()->email(),
        'dni' => fake()->unique()->numerify('########'),
        'role' => RoleEnum::ADMIN->value,
    ];

    actingAs($user)->put(route('users.update', $targetUser), $userData);

    $this->assertDatabaseHas('users', [
        'id' => $targetUser->id,
        'name' => $userData['name'],
        'email' => $userData['email'],
        'dni' => $userData['dni'],
    ]);
});
