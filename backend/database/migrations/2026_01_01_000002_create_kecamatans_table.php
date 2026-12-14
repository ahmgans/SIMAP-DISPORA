<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kecamatans', function (Blueprint $table) {
            $table->id();
            $table->string('kode_wilayah', 15)->unique(); // Kode Kemendagri: 32.74.01, dsb.
            $table->string('nama_kecamatan', 60)->unique();
            $table->decimal('luas_wilayah_km2', 8, 2)->default(0);
            $table->unsignedInteger('jumlah_pemuda_terdata')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kecamatans');
    }
};
