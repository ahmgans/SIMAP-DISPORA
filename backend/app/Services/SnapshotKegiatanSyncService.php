<?php

namespace App\Services;

use App\Models\Kecamatan;
use App\Models\KegiatanPemuda;

class SnapshotKegiatanSyncService
{
    public function sync(array $payload, ?int $userId = null): void
    {
        if (!array_key_exists('kegiatanList', $payload)) return;
        $items = $payload['kegiatanList'];
        if (!is_array($items)) {
            return;
        }

        $kecamatanIds = Kecamatan::query()->pluck('id', 'nama_kecamatan');
        $fallbackKecamatanId = Kecamatan::query()->value('id');
        foreach ($items as $item) {
            if (!is_array($item) || empty($item['id_kegiatan']) || empty($item['nama_kegiatan'])) {
                continue;
            }

            $snapshotId = (string) $item['id_kegiatan'];
            KegiatanPemuda::query()->updateOrCreate(
                ['snapshot_id' => $snapshotId],
                [
                    'kecamatan_id' => $kecamatanIds[$item['kecamatan'] ?? ''] ?? $fallbackKecamatanId,
                    'nama_kegiatan' => (string) $item['nama_kegiatan'],
                    'bidang_kegiatan' => $this->mapBidang($item),
                    'lokasi' => (string) ($item['lokasi'] ?? '-'),
                    'tanggal_mulai' => $item['tanggal_mulai'] ?? now()->toDateString(),
                    'tanggal_selesai' => $item['tanggal_selesai'] ?? ($item['tanggal_mulai'] ?? now()->toDateString()),
                    'jumlah_peserta_total' => max(0, (int) ($item['jumlah_peserta'] ?? 0)),
                    'jumlah_peserta_pemuda' => max(0, (int) ($item['jumlah_peserta_pemuda'] ?? 0)),
                    'status' => $this->mapStatus($item['status_kegiatan'] ?? ''),
                    'penanggung_jawab' => (string) ($item['penanggung_jawab'] ?? '-'),
                    'deskripsi' => $item['hasil_kegiatan'] ?? ($item['keterangan'] ?? null),
                    'created_by' => $userId,
                ]
            );
        }

        KegiatanPemuda::query()->whereNotNull('snapshot_id')
            ->whereNotIn('snapshot_id', array_column($items, 'id_kegiatan'))->delete();
    }

    private function mapBidang(array $item): string
    {
        $source = strtolower(implode(' ', [
            $item['bidang_utama'] ?? '',
            $item['bidang_induk'] ?? '',
            $item['klasifikasi_pilar'] ?? '',
            $item['kategori'] ?? '',
        ]));

        if (strpos($source, 'wirausaha') !== false) return 'Kewirausahaan';
        if (strpos($source, 'seni') !== false || strpos($source, 'budaya') !== false) return 'Seni Budaya';
        if (strpos($source, 'teknologi') !== false || strpos($source, 'inovasi') !== false) return 'Teknologi & Inovasi';
        if (strpos($source, 'olahraga') !== false || strpos($source, 'atlet') !== false) return 'Olahraga & Prestasi';

        return 'Kepemimpinan & Organisasi';
    }

    private function mapStatus(string $status): string
    {
        $normalized = strtolower($status);
        if ($normalized === 'terlaksana' || $normalized === 'selesai') return 'selesai';
        if ($normalized === 'sedang berjalan' || $normalized === 'berjalan') return 'berjalan';
        if ($normalized === 'dibatalkan') return 'dibatalkan';
        return 'terjadwal';
    }
}
