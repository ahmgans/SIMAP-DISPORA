<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('sarana_prasaranas')->insertOrIgnore([
            'id_sarana' => 'SAR-006',
            'nama_fasilitas' => 'Kolam Renang Catherine Surya',
            'jenis_fasilitas' => 'Kolam Renang',
            'tipe' => 'Outdoor',
            'lokasi' => 'Komplek Kolam Renang Catherine Surya, Cirebon',
            'kecamatan' => 'Kesambi',
            'kapasitas' => 500,
            'kondisi' => 'Baik',
            'status' => 'Tersedia',
            'tarif_per_jam' => 0,
            'fasilitas_pendukung' => 'Kolam renang, ruang bilas, toilet, area tunggu',
            'penanggung_jawab' => 'Unit Pelaksana DISPORA',
            'kontak_pj' => null,
            'keterangan' => 'Fasilitas kolam renang untuk latihan dan kegiatan olahraga air.',
            'dokumentasi_url' => null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    public function down(): void
    {
        DB::table('sarana_prasaranas')->where('id_sarana', 'SAR-006')->delete();
    }
};
