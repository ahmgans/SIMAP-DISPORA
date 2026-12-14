<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('sarana_prasaranas')
            ->where('id_sarana', 'SAR-002')
            ->update([
                'nama_fasilitas' => 'Stadion Bima 2 (Bima Madya)',
                'status' => 'Tersedia',
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        DB::table('sarana_prasaranas')
            ->where('id_sarana', 'SAR-002')
            ->update([
                'nama_fasilitas' => 'Stadion Utama Madya Bima',
                'status' => 'Dalam Pemeliharaan',
                'updated_at' => now(),
            ]);
    }
};
