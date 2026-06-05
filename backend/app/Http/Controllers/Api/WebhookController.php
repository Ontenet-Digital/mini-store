<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\StripeWebhookService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WebhookController extends Controller
{
    public function __construct(
        private readonly StripeWebhookService $stripeWebhookService,
    ) {}

    public function handle(Request $request): JsonResponse
    {
        return $this->stripeWebhookService->handle($request);
    }
}
