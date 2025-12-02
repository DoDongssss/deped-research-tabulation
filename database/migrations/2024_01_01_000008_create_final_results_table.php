<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('final_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('presentation_id')->constrained()->onDelete('cascade');
            $table->decimal('average_score', 5, 2); // Average of all judge scores
            $table->integer('total_judges_scored'); // Number of judges who scored
            $table->integer('rank_in_theme')->nullable(); // Rank within the theme
            $table->integer('rank_overall')->nullable(); // Rank across all themes
            $table->json('judge_scores')->nullable(); // Store individual judge scores
            $table->enum('status', ['pending', 'completed'])->default('pending');
            $table->timestamps();
            
            // Ensure one result per presentation
            $table->unique('presentation_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('final_results');
    }
}; 