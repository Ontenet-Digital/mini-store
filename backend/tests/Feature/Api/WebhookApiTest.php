<?php

namespace Tests\Feature\Api;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WebhookApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_rejects_webhook_without_valid_signature(): void
    {
        config(['services.stripe.webhook' => 'whsec_test_secret']);

        $response = $this->postJson('/api/v1/webhook/stripe', [
            'id' => 'evt_test',
            'type' => 'checkout.session.completed',
        ], [
            'Stripe-Signature' => 'invalid',
        ]);

        $response->assertStatus(400)
            ->assertJsonPath('error', 'Invalid webhook signature');
    }
}
