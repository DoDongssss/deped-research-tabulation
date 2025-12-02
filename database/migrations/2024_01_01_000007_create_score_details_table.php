<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('score_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('judge_score_id')->constrained()->onDelete('cascade');
            $table->foreignId('criterion_id')->constrained()->onDelete('cascade');
            $table->enum('rating', ['excellent', 'good', 'fair']);
            $table->integer('points_earned');
            $table->timestamps();
            
            // Ensure one score detail per criterion per judge score
            $table->unique(['judge_score_id', 'criterion_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('score_details');
    }
}; 