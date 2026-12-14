<?php

namespace App\Services;

use App\Models\SaranaPrasarana;

class FacilityAvailabilityService
{
    public function status(SaranaPrasarana $facility): string
    {
        $payload = app(ModuleDataStore::class)->read()['payload'] ?? [];
        foreach (($payload['pemeliharaanSaranaList'] ?? []) as $maintenance) {
            if (($maintenance['id_sarana'] ?? null) === $facility->id_sarana
                && in_array($maintenance['status'] ?? '', ['Dilaporkan', 'Diproses'], true)) {
                return 'Dalam Pemeliharaan';
            }
        }
        return $facility->status ?? 'Tidak Tersedia';
    }
}
