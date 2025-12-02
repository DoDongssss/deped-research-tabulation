<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('criteria', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained()->onDelete('cascade');
            $table->string('name'); // e.g., "Delivery", "Logical Presentation"
            $table->text('description')->nullable();
            $table->integer('max_points'); // e.g., 10, 5, etc.
            $table->integer('excellent_points'); // Points for excellent rating
            $table->integer('good_points'); // Points for good rating
            $table->integer('fair_points'); // Points for fair rating
            $table->integer('order'); // For ordering criteria in the form
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('criteria');
    }
}; 