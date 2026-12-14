<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('sarana_prasaranas')->where('id_sarana', 'SAR-001')
            ->where('nama_fasilitas', 'Gedung Olahraga (GOR) Bima Utama')
            ->update([
                'nama_fasilitas' => 'Stadion Bima Utama',
                'jenis_fasilitas' => 'Stadion',
                'tipe' => 'Outdoor',
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        DB::table('sarana_prasaranas')->where('id_sarana', 'SAR-001')
            ->where('nama_fasilitas', 'Stadion Bima Utama')
            ->update([
                'nama_fasilitas' => 'Gedung Olahraga (GOR) Bima Utama',
                'jenis_fasilitas' => 'GOR',
                'tipe' => 'Indoor',
                'updated_at' => now(),
            ]);
    }
};
