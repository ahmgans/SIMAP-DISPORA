<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SaranaPrasarana;
use App\Services\ModuleDataStore;

class MigrateSaranaJsonToSqlSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run(): void
    {
        $stored = app(ModuleDataStore::class)->read();
        if (!$stored) {
            echo "Data modul tidak ditemukan. Lewati...\n";
            return;
        }
        $payload = $stored['payload'];
        $saranaList = $payload['saranaList'] ?? [];

        if (empty($saranaList)) {
            echo "Data saranaList kosong di JSON. Lewati...\n";
            return;
        }

        foreach ($saranaList as $s) {
            SaranaPrasarana::updateOrCreate(
                ['id_sarana' => $s['id_sarana'] ?? ('SAR-' . uniqid())],
                [
                    'nama_fasilitas' => $s['nama_fasilitas'] ?? 'Fasilitas Tak Dikenal',
                    'jenis_fasilitas' => $s['jenis_fasilitas'] ?? null,
                    'tipe' => $s['tipe'] ?? null,
                    'lokasi' => $s['lokasi'] ?? '-',
                    'kecamatan' => $s['kecamatan'] ?? null,
                    'kapasitas' => isset($s['kapasitas']) ? (int) $s['kapasitas'] : 0,
                    'kondisi' => $s['kondisi'] ?? null,
                    'status' => $s['status'] ?? null,
                    'tarif_per_jam' => isset($s['tarif_per_jam']) ? (float) $s['tarif_per_jam'] : null,
                    'fasilitas_pendukung' => $s['fasilitas_pendukung'] ?? null,
                    'penanggung_jawab' => $s['penanggung_jawab'] ?? '-',
                    'kontak_pj' => $s['kontak_pj'] ?? null,
                    'keterangan' => $s['keterangan'] ?? null,
                    'dokumentasi_url' => $s['dokumentasi_url'] ?? null,
                ]
            );
        }

        echo "Berhasil memigrasikan " . count($saranaList) . " data Sarana ke tabel SQL.\n";
    }
}
