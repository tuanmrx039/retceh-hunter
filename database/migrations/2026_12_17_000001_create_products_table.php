<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('name_en');
            $table->string('category', 50)->index();
            $table->string('cat_label', 80);
            $table->string('cat_label_en', 80);
            $table->unsignedBigInteger('price');
            $table->unsignedBigInteger('old_price');
            $table->string('badge', 50)->nullable();
            $table->string('badge_en', 50)->nullable();
            $table->string('color', 20)->default('#7A141C');
            $table->json('stack');
            $table->text('description');
            $table->text('description_en');
            $table->json('features');
            $table->json('features_en');
            $table->string('version', 30);
            $table->string('demo');
            $table->string('demo_en');
            $table->string('buy_url');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
