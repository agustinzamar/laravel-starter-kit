<?php

declare(strict_types=1);

use App\Models\Role;
use App\Models\User;

it('attaches a role to a user', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $role = Role::factory()->create(['name' => 'AttachRole']);
    $user = User::factory()->create();

    $response = $this->actingAs($actor)->post(route('roles.users.attach', [
        'role' => $role->id,
        'user' => $user->id,
    ]));

    $response->assertRedirect();

    $user->refresh();

    expect($user->hasRole('AttachRole'))->toBeTrue();
});

it('detaches a role from a user', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.update');

    $role = Role::factory()->create(['name' => 'DetachRole']);
    $user = User::factory()->create();
    $user->addRole($role->name);

    $response = $this->actingAs($actor)->delete(route('roles.users.detach', [
        'role' => $role->id,
        'user' => $user->id,
    ]));

    $response->assertRedirect();

    $user->refresh();

    expect($user->hasRole('DetachRole'))->toBeFalse();
});

it('redirects guest to login when attaching role', function () {
    $role = Role::factory()->create(['name' => 'AttachRole']);
    $user = User::factory()->create();

    $response = $this->post(route('roles.users.attach', ['role' => $role->id, 'user' => $user->id]));

    $response->assertRedirectToRoute('login');
});

it('redirects guest to login when detaching role', function () {
    $role = Role::factory()->create(['name' => 'DetachRole']);
    $user = User::factory()->create();

    $response = $this->delete(route('roles.users.detach', ['role' => $role->id, 'user' => $user->id]));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when attaching', function () {
    $actor = User::factory()->create();
    // no permission given

    $role = Role::factory()->create(['name' => 'AttachRole']);
    $user = User::factory()->create();

    $response = $this->actingAs($actor)->post(route('roles.users.attach', ['role' => $role->id, 'user' => $user->id]));

    $response->assertForbidden();
});

it('forbids user without permission when detaching', function () {
    $actor = User::factory()->create();
    // no permission given

    $role = Role::factory()->create(['name' => 'DetachRole']);
    $user = User::factory()->create();
    $user->addRole($role->name);

    $response = $this->actingAs($actor)->delete(route('roles.users.detach', ['role' => $role->id, 'user' => $user->id]));

    $response->assertForbidden();
});
