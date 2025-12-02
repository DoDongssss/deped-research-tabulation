<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('judge_scores', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Judge
            $table->foreignId('presentation_id')->constrained()->onDelete('cascade');
            $table->integer('total_score');
            $table->text('comments')->nullable();
            $table->enum('status', ['draft', 'submitted'])->default('draft');
            $table->timestamp('submitted_at')->nullable();
            $table->timestamps();
            
            // Ensure one score per judge per presentation
            $table->unique(['user_id', 'presentation_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('judge_scores');
    }
}; 