<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $snapshot = DB::table('app_snapshots')->where('key', 'simap-global')->first();
        $payload = $snapshot ? json_decode($snapshot->payload, true) : [];
        $byName = [];

        foreach (($payload['saranaList'] ?? []) as $facility) {
            if (!empty($facility['nama_fasilitas']) && !empty($facility['id_sarana'])) {
                $byName[$facility['nama_fasilitas']] = $facility['id_sarana'];
            }
        }

        $aliases = [
            'Stadion Bima 1 (Bima Utama)' => 'SAR-002',
            'Stadion Bima 2 (Bima Madya)' => 'SAR-002',
            'Lapangan Tenis' => 'SAR-003',
            'Sport Hall Bima' => 'SAR-004',
        ];

        DB::table('peminjaman_saranas')
            ->where(function ($query) {
                $query->whereNull('fasilitas_id')->orWhere('fasilitas_id', '');
            })
            ->orderBy('id')
            ->each(function ($booking) use ($byName, $aliases) {
                $facilityId = $byName[$booking->fasilitas_nama] ?? $aliases[$booking->fasilitas_nama] ?? null;
                if ($facilityId) {
                    DB::table('peminjaman_saranas')->where('id', $booking->id)->update(['fasilitas_id' => $facilityId]);
                }
            });
    }

    public function down(): void
    {
        // Data identifiers are retained because removing valid links would be destructive.
    }
};
