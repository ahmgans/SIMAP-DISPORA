<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $facilities = [
            ['SAR-007','Gedung Olahraga Bima / Sport Hall','Gedung Olahraga','Indoor'],
            ['SAR-008','Lapangan Tenis Bima Madya','Lapangan','Outdoor'],
            ['SAR-009','Kolam Renang/Loncat Indah Bima Madya','Kolam Renang','Outdoor'],
            ['SAR-010','Gedung Merpati Putih','Gedung','Indoor'],
            ['SAR-011','Gedung Pemuda','Gedung','Indoor'],
            ['SAR-012','Venue BMX','Venue','Outdoor'],
            ['SAR-013','Lapangan Parkir Catherine Surya untuk Kegiatan','Lapangan Parkir','Outdoor'],
            ['SAR-014','Lapangan Parkir Sekitar Stadion Bima untuk Kegiatan','Lapangan Parkir','Outdoor'],
            ['SAR-015','Gedung Rarasantang','Gedung','Indoor'],
            ['SAR-016','Lapangan Olahraga Kebon Pelok','Lapangan','Outdoor'],
            ['SAR-017','Lapangan Olahraga Kesenden','Lapangan','Outdoor'],
        ];
        foreach ($facilities as [$id, $name, $type, $area]) {
            DB::table('sarana_prasaranas')->updateOrInsert(['id_sarana'=>$id], [
                'nama_fasilitas'=>$name, 'jenis_fasilitas'=>$type, 'tipe'=>$area,
                'lokasi'=>'Kota Cirebon', 'kecamatan'=>null, 'kapasitas'=>0, 'kondisi'=>'Baik',
                'status'=>'Tersedia', 'tarif_per_jam'=>null, 'fasilitas_pendukung'=>null,
                'penanggung_jawab'=>'UPT DISPORA Kota Cirebon', 'kontak_pj'=>null,
                'keterangan'=>'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',
                'dokumentasi_url'=>null, 'created_at'=>now(), 'updated_at'=>now(),
            ]);
        }
    }

    public function down(): void
    {
        DB::table('sarana_prasaranas')->whereIn('id_sarana', [
            'SAR-007','SAR-008','SAR-009','SAR-010','SAR-011','SAR-012','SAR-013','SAR-014','SAR-015','SAR-016','SAR-017',
        ])->delete();
    }
};
