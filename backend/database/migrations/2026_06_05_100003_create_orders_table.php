<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('stripe_session_id', 200)->unique();
            $table->string('stripe_payment_intent_id', 200)->nullable()->unique();
            $table->string('customer_email', 255);
            $table->string('customer_name', 255)->nullable();
            $table->decimal('subtotal', 10, 2);
            $table->decimal('tax', 10, 2)->default(0.00);
            $table->decimal('total', 10, 2);
            $table->char('currency', 3)->default('usd');
            $table->enum('status', ['pending', 'paid', 'failed', 'refunded']);
            $table->string('stripe_status', 50)->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();

            $table->index('customer_email');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
