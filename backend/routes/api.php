<?php

use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\CheckoutController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\WebhookController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{slug}', [ProductController::class, 'show']);
    Route::get('/categories', [CategoryController::class, 'index']);

    Route::post('/checkout/session', [CheckoutController::class, 'createSession']);
    Route::get('/checkout/session/{sessionId}', [CheckoutController::class, 'getSession']);

    Route::get('/orders/{email}', [OrderController::class, 'indexByEmail']);
    Route::get('/orders/detail/{sessionId}', [OrderController::class, 'showBySession']);

    Route::post('/webhook/stripe', [WebhookController::class, 'handle'])
        ->withoutMiddleware(['throttle:api']);
});
