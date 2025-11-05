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
        Schema::create('item_notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('type'); // e.g., 'claim', 'message', 'item_match', 'claim_approved'
            $table->string('title');
            $table->text('message');
            $table->foreignId('lost_item_id')->nullable()->constrained('lost_items')->onDelete('cascade');
            $table->foreignId('found_item_id')->nullable()->constrained('found_items')->onDelete('cascade');
            $table->foreignId('claim_id')->nullable()->constrained('claims')->onDelete('cascade');
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('item_notifications');
    }
};
