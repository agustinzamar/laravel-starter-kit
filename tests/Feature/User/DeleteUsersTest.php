<?php

declare(strict_types=1);

use App\Models\User;

it('deletes a user when actor has permission', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.delete');

    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->delete(route('users.destroy', $targetUser->id));

    $response->assertRedirect();
    $response->assertSessionHasSuccessMessage();

    $targetUser->refresh();
    expect($targetUser->trashed())->toBeTrue();
});

it('redirects guest to login when attempting to delete user', function () {
    $targetUser = User::factory()->create();

    $response = $this->delete(route('users.destroy', $targetUser->id));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when attempting to delete user', function () {
    $actor = User::factory()->create();
    $targetUser = User::factory()->create();

    $response = $this->actingAs($actor)->delete(route('users.destroy', $targetUser->id));

    $response->assertForbidden();
});

it('404s for non-existent user when deleting', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.delete');

    $response = $this->actingAs($actor)->delete(route('users.destroy', 99999));

    $response->assertNotFound();
});
