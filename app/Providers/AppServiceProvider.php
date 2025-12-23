<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\ServiceProvider;
use Illuminate\Testing\TestResponse;

final class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        if (app()->isLocal() && class_exists(\Laravel\Telescope\TelescopeServiceProvider::class)) {
            $this->app->register(\Laravel\Telescope\TelescopeServiceProvider::class);
            $this->app->register(TelescopeServiceProvider::class);
        }
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->bootJsonResource();

        $this->configureRedirectResponse();
        $this->configureTestResponse();
    }

    /**
     * Configure Redirect Response
     */
    public function configureRedirectResponse(): void
    {
        RedirectResponse::macro('withErrorMessage', function (string $message) {
            return $this->with('messages', ['error' => $message]);
        });

        RedirectResponse::macro('withSuccessMessage', function (string $message) {
            return $this->with('messages', ['success' => $message]);
        });
    }

    public function configureTestResponse(): void
    {
        TestResponse::macro('assertSessionHasSuccessMessage', function () {
            return $this->assertSessionHas('messages.success');
        });

        TestResponse::macro('assertSessionHasErrorMessage', function () {
            return $this->assertSessionHas('messages.error');
        });

        TestResponse::macro('assertSessionDoesntHaveErrorMessage', function () {
            return $this->assertSessionMissing('messages.error');
        });
    }

    public function bootJsonResource(): void
    {
        JsonResource::withoutWrapping();
    }
}
