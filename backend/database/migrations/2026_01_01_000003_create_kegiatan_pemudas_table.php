<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kegiatan_pemudas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kecamatan_id')
                  ->constrained('kecamatans')
                  ->cascadeOnUpdate()
                  ->restrictOnDelete();

            $table->string('nama_kegiatan');
            $table->enum('bidang_kegiatan', [
                'Kewirausahaan', 
                'Seni Budaya', 
                'Teknologi & Inovasi', 
                'Kepemimpinan & Organisasi', 
                'Olahraga & Prestasi'
            ]);
            $table->string('lokasi');
            $table->date('tanggal_mulai');
            $table->date('tanggal_selesai');
            
            // Metrik Partisipasi Pemuda & Olahraga
            $table->unsignedInteger('jumlah_peserta_total')->default(0);
            $table->unsignedInteger('jumlah_peserta_pemuda')->default(0);
            
            $table->enum('status', ['terjadwal', 'berjalan', 'selesai', 'dibatalkan'])
                  ->default('selesai');
            
            $table->string('penanggung_jawab');
            $table->text('deskripsi')->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            // -------------------------------------------------------------
            // STRATEGI INDEXING UNTUK OPTIMASI PERFORMA QUERY ANALITIK
            // -------------------------------------------------------------
            
            // 1. Single Index untuk filter tanggal
            $table->index('tanggal_mulai');
            
            // 2. Composite Index untuk GROUP BY kecamatan_id WHERE status
            $table->index(['kecamatan_id', 'status']);
            
            // 3. Composite Index untuk query analitik tren bulanan & filter wilayah
            $table->index(['tanggal_mulai', 'kecamatan_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kegiatan_pemudas');
    }
};
