<?php

declare(strict_types=1);

use App\Models\User;

it('restores a soft deleted user when actor has permission', function () {
    $actor = User::factory()->create();
    $actor->givePermission('users.restore');

    $target = User::factory()->create();
    $target->delete();

    expect($target->trashed())->toBeTrue();

    $response = $this->actingAs($actor)->post(route('users.restore', $target->id));

    $response->assertRedirect();

    $target->refresh();

    expect($target->trashed())->toBeFalse();
});

it('redirects guest to login when attempting to restore', function () {
    $target = User::factory()->create();
    $target->delete();

    $response = $this->post(route('users.restore', $target->id));

    $response->assertRedirectToRoute('login');
});

it('forbids user without permission when attempting to restore', function () {
    $actor = User::factory()->create();

    $target = User::factory()->create();
    $target->delete();

    $response = $this->actingAs($actor)->post(route('users.restore', $target->id));

    $response->assertForbidden();
});
