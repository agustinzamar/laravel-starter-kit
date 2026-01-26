<?php

declare(strict_types=1);

use App\Models\Role;
use App\Models\User;

it('deletes a role', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.delete');
    $role = Role::factory()->create(['name' => 'DeleteRole']);

    $response = $this->actingAs($user)->delete(route('roles.destroy', $role->id));

    $response->assertRedirect();
    $response->assertSessionHasSuccessMessage();
    $this->assertDatabaseMissing('roles', ['id' => $role->id]);
});

it('404s for non-existent role', function () {
    $user = User::factory()->create();
    $user->givePermission('roles.delete');

    $response = $this->actingAs($user)->delete(route('roles.destroy', 99999));

    $response->assertNotFound();
});

it('redirects guest to login', function () {
    $role = Role::factory()->create(['name' => 'DeleteRole']);

    $response = $this->delete(route('roles.destroy', $role->id));

    $response->assertRedirectToRoute('login');
});
