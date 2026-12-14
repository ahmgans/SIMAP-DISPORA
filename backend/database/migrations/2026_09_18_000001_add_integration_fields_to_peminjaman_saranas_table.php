<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->unsignedInteger('jumlah_peserta')->default(0)->after('keperluan');
        });
    }

    public function down(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->dropColumn('jumlah_peserta');
        });
    }
};
