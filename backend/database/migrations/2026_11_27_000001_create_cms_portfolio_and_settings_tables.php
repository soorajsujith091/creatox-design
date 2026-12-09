<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('cms_projects', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 180)->unique();
            $table->string('title', 255);
            $table->string('category', 100)->default('Portfolio');
            $table->text('description')->nullable();
            $table->text('image')->nullable();
            $table->json('gallery')->nullable();
            $table->json('tags')->nullable();
            $table->json('blocks')->nullable();
            $table->string('source', 255)->nullable();
            $table->string('status', 50)->default('published');
            $table->timestamps();
        });

        Schema::create('cms_testimonials', function (Blueprint $table) {
            $table->id();
            $table->string('title', 255);
            $table->text('video_url');
            $table->timestamps();
        });

        Schema::create('cms_logos', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255);
            $table->string('file', 255);
            $table->string('href', 255)->nullable();
            $table->boolean('active')->default(true);
            $table->timestamps();
        });

        Schema::create('cms_studio', function (Blueprint $table) {
            $table->unsignedInteger('id')->default(1)->primary();
            $table->string('name', 255);
            $table->text('tagline')->nullable();
            $table->string('phone1', 50)->nullable();
            $table->string('phone2', 50)->nullable();
            $table->string('whatsapp', 50)->nullable();
            $table->string('email', 255)->nullable();
            $table->text('address')->nullable();
            $table->string('address_short', 255)->nullable();
            $table->string('hours', 255)->nullable();
            $table->string('established', 50)->nullable();
            $table->string('director_name', 255)->nullable();
            $table->text('director_image')->nullable();
            $table->json('social_links')->nullable();
            $table->timestamps();
        });

        Schema::create('cms_team', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255);
            $table->string('role', 255)->default('');
            $table->string('department', 100)->default('Design');
            $table->text('image')->nullable();
            $table->string('linkedin', 255)->nullable();
            $table->string('website', 255)->nullable();
            $table->string('email', 255)->nullable();
            $table->string('phone', 50)->nullable();
            $table->string('joined_date', 50)->nullable();
            $table->string('employment_type', 50)->default('Full-Time');
            $table->integer('sort_order')->default(1);
            $table->boolean('active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('cms_team');
        Schema::dropIfExists('cms_studio');
        Schema::dropIfExists('cms_logos');
        Schema::dropIfExists('cms_testimonials');
        Schema::dropIfExists('cms_projects');
    }
};
