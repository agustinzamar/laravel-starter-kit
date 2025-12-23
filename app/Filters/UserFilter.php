<?php

declare(strict_types=1);

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;

readonly class UserFilter
{
    public function __construct(
        public ?string $query = null,
        public ?string $name = null,
        public ?string $email = null,
        public ?string $role = null
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            query: $data['query'] ?? null,
            name: $data['name'] ?? null,
            email: $data['email'] ?? null,
            role: $data['role'] ?? null
        );
    }

    public function filter(Builder $query): Builder
    {
        if ($this->query) {
            $query->where(function (Builder $q) {
                $q->where('name', 'like', '%'.$this->query.'%')
                    ->orWhere('email', 'like', '%'.$this->query.'%');
            });
        }

        if ($this->name) {
            $query->where('name', 'like', '%'.$this->name.'%');
        }

        if ($this->email) {
            $query->where('email', 'like', '%'.$this->email.'%');
        }

        if ($this->role) {
            $query->whereHas('roles', function (Builder $q) {
                $q->where('name', $this->role);
            });
        }

        return $query;
    }
}
