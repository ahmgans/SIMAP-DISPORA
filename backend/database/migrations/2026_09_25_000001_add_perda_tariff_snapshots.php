<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->string('tariff_rule_id')->nullable();
            $table->string('tariff_version')->nullable();
            $table->json('tariff_snapshot')->nullable();
            $table->json('usage_parameters')->nullable();
        });
        Schema::create('peminjaman_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('peminjaman_id')->constrained('peminjaman_saranas')->cascadeOnDelete();
            $table->string('fasilitas_id');
            $table->date('date');
            $table->time('start');
            $table->time('end');
            $table->index(['fasilitas_id','date']);
        });
    }
    public function down(): void
    {
        Schema::dropIfExists('peminjaman_sessions');
        Schema::table('peminjaman_saranas', fn(Blueprint $table) => $table->dropColumn(['tariff_rule_id','tariff_version','tariff_snapshot','usage_parameters']));
    }
};
