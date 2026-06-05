<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;

class CreateCheckoutSessionRequest extends ApiFormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => [
                'required',
                'integer',
                Rule::exists('products', 'id')->where('is_active', 1),
            ],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:10'],
            'customer_email' => ['nullable', 'email'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'items.*.product_id.exists' => 'The selected product is inactive or out of stock.',
        ];
    }
}
