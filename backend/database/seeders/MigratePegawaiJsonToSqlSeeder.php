<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Pegawai;
use App\Services\ModuleDataStore;

class MigratePegawaiJsonToSqlSeeder extends Seeder
{
    public function run()
    {
        $stored = app(ModuleDataStore::class)->read();
        if (!$stored) {
            echo "Data modul tidak ditemukan. Lewati...\n";
            return;
        }
        $payload = $stored['payload'];
        $pegawaiList = $payload['pegawaiList'] ?? [];

        if (empty($pegawaiList)) {
            echo "Data pegawaiList kosong di JSON. Lewati...\n";
            return;
        }

        foreach ($pegawaiList as $p) {
            Pegawai::updateOrCreate(
                ['id_pegawai' => $p['id_pegawai'] ?? ('PEG-' . uniqid())],
                [
                    'nip' => $p['nip'] ?? null,
                    'nama' => $p['nama'] ?? 'Pegawai Tak Bernama',
                    'jabatan' => $p['jabatan'] ?? 'Staf',
                    'unit_kerja' => $p['unit_kerja'] ?? null,
                    'bidang' => $p['bidang'] ?? null,
                    'sub_bidang' => $p['sub_bidang'] ?? null,
                    'pangkat_golongan' => $p['pangkat_golongan'] ?? null,
                    'status_kepegawaian' => $p['status_kepegawaian'] ?? null,
                    'tahun_masuk' => isset($p['tahun_masuk']) ? (int) $p['tahun_masuk'] : null,
                    'tanggal_masuk' => $p['tanggal_masuk'] ?? null,
                    'no_hp' => $p['no_hp'] ?? null,
                    'email' => $p['email'] ?? null,
                    'keterangan' => $p['keterangan'] ?? null,
                ]
            );
        }

        echo "Berhasil memigrasikan " . count($pegawaiList) . " data Pegawai ke tabel SQL.\n";
    }
}
