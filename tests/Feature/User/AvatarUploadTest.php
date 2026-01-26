<?php

declare(strict_types=1);

use App\Models\User;
use Illuminate\Http\UploadedFile;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\post;

beforeEach(function () {
    $this->user = User::factory()->create();
});

it('allows authenticated user to upload avatar', function () {
    $file = UploadedFile::fake()->image('avatar.jpg');

    $response = actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $file,
        ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();

    expect($this->user->fresh()->getMedia('avatar'))->toHaveCount(1);
});

it('requires authentication to upload avatar', function () {
    $file = UploadedFile::fake()->image('avatar.jpg');

    $response = post(route('avatar.update'), [
        'avatar' => $file,
    ]);

    $response->assertRedirect(route('login'));
});

it('validates avatar is required', function () {
    $response = actingAs($this->user)
        ->post(route('avatar.update'), []);

    $response->assertSessionHasErrors('avatar');
});

it('validates avatar must be an image', function () {
    $file = UploadedFile::fake()->create('document.pdf', 100);

    $response = actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $file,
        ]);

    $response->assertSessionHasErrors('avatar');
});

it('validates avatar must not exceed maximum file size', function () {
    $file = UploadedFile::fake()->image('avatar.jpg')->size(6000); // 6MB

    $response = actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $file,
        ]);

    $response->assertSessionHasErrors('avatar');
});

it('accepts valid image formats', function (string $extension) {
    $file = UploadedFile::fake()->image("avatar.{$extension}");

    $response = actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $file,
        ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();

    expect($this->user->fresh()->getMedia('avatar'))->toHaveCount(1);
})->with(['jpg', 'jpeg', 'png', 'webp']);

it('updates user avatar using media library', function () {
    $file = UploadedFile::fake()->image('avatar.jpg');

    actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $file,
        ]);

    $this->user->refresh();

    expect($this->user->getMedia('avatar'))->toHaveCount(1);
    expect($this->user->avatar)->not->toBeNull();
});

it('replaces old avatar when uploading new one', function () {
    $oldFile = UploadedFile::fake()->image('old-avatar.jpg');

    actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $oldFile,
        ]);

    expect($this->user->fresh()->getMedia('avatar'))->toHaveCount(1);
    $oldMediaId = $this->user->getFirstMedia('avatar')->id;

    $newFile = UploadedFile::fake()->image('new-avatar.jpg');

    actingAs($this->user)
        ->post(route('avatar.update'), [
            'avatar' => $newFile,
        ]);

    $this->user->refresh();

    expect($this->user->getMedia('avatar'))->toHaveCount(1);
    expect($this->user->getFirstMedia('avatar')->id)->not->toBe($oldMediaId);
});
