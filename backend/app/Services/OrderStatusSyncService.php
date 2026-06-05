<?php

namespace App\Services;

use App\Http\Controllers\Api\CheckoutController;
use App\Models\Order;
use Stripe\Checkout\Session;
use Stripe\Exception\ApiErrorException;
use Stripe\Stripe;

class OrderStatusSyncService
{
    public function __construct(
        private readonly StripeWebhookService $stripeWebhookService,
    ) {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    public function syncFromStripe(Order $order, string $sessionId): Order
    {
        if (! config('services.stripe.secret')) {
            return $order;
        }

        try {
            $session = Session::retrieve($sessionId);
        } catch (ApiErrorException) {
            return $order;
        }

        if ($session->payment_status === 'paid' && $order->status === Order::STATUS_PENDING) {
            $this->stripeWebhookService->handleSessionCompleted($session);

            return $order->fresh(['orderItems']);
        }

        if ($session->status === 'expired' && $order->status === Order::STATUS_PENDING) {
            $this->stripeWebhookService->handleSessionExpired($session);

            return $order->fresh(['orderItems']);
        }

        if ($order->customer_email === CheckoutController::PENDING_EMAIL_PLACEHOLDER) {
            $email = $session->customer_details?->email ?? $session->customer_email;

            if ($email) {
                $order->update(['customer_email' => $email]);
            }
        }

        return $order->fresh(['orderItems']);
    }
}
