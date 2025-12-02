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
        Schema::create('judge_drafts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('presentation_id')->constrained()->onDelete('cascade');
            $table->json('scores'); // Store the scores for each criterion
            $table->text('comments')->nullable(); // Draft comments
            $table->timestamp('last_saved_at');
            $table->timestamps();
            
            // Ensure one draft per judge per presentation
            $table->unique(['user_id', 'presentation_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('judge_drafts');
    }
}; 