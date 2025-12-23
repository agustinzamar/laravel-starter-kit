<?php

declare(strict_types=1);

use App\Enums\RoleEnum;
use App\Models\User;

use function Pest\Laravel\actingAs;

test('Only Admin users can access the employees list', function (RoleEnum $role) {
    $user = User::factory()->create()->addRole($role);

    $response = actingAs($user)->get(route('users.index'));

    if ($role === RoleEnum::ADMIN) {
        $response->assertOk();
    } else {
        $response->assertForbidden();
    }
})->with('roles');
