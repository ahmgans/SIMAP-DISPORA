<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->decimal('tarif_per_jam', 15, 2)->nullable()->after('fasilitas_nama');
            $table->decimal('biaya_sewa', 15, 2)->nullable()->after('tarif_per_jam');
        });
    }

    public function down(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->dropColumn(['tarif_per_jam', 'biaya_sewa']);
        });
    }
};