<?php

declare(strict_types=1);

namespace App\Http\Requests\User;

use App\Enums\RoleEnum;
use App\Traits\FiltersSortsAndPaginates;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ListUsersRequest extends FormRequest
{
    use FiltersSortsAndPaginates;

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user()->hasRole(RoleEnum::ADMIN);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array|string>
     */
    public function rules(): array
    {
        return [
            ...$this->baseRules(),
            'filters.name' => 'nullable|string|max:255',
            'filters.email' => 'nullable|email|max:255',
            'filters.role' => 'nullable|string|max:255',
        ];
    }
}
