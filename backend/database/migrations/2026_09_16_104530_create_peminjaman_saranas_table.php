<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('peminjaman_saranas', function (Blueprint $table) {
            $table->id();
            $table->string('kode_pengajuan')->unique();
            $table->string('fasilitas_id')->nullable();
            $table->string('fasilitas_nama');
            $table->string('nama_peminjam');
            $table->string('instansi')->nullable();
            $table->string('email')->nullable();
            $table->string('nomor_telepon');
            $table->date('tanggal_peminjaman');
            $table->time('jam_mulai');
            $table->time('jam_selesai');
            $table->text('keperluan');
            $table->string('status')->default('menunggu_verifikasi'); // menunggu_verifikasi, disetujui, ditolak, dibatalkan
            $table->text('catatan_admin')->nullable();
            $table->string('admin_id')->nullable();
            $table->timestamp('waktu_keputusan')->nullable();
            $table->string('sumber')->default('SISAPOR'); // Asal request
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('peminjaman_saranas');
    }
};
