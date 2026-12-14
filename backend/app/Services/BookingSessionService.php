<?php

namespace App\Services;

use App\Models\PeminjamanSarana;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BookingSessionService
{
    public function assertAvailable(string $facilityId, array $sessions, ?int $ignoreId = null): void
    {
        $facility = \App\Models\SaranaPrasarana::where('id_sarana', $facilityId)->first();
        if (!$facility || app(FacilityAvailabilityService::class)->status($facility) !== 'Tersedia') {
            throw ValidationException::withMessages(['fasilitas_id'=>'Fasilitas tidak tersedia di SIMAP atau sedang dalam pemeliharaan.']);
        }
        foreach ($sessions as $s) {
            $active = [PeminjamanSarana::STATUS_MENUNGGU, PeminjamanSarana::STATUS_DISETUJUI];
            $conflict = DB::table('peminjaman_sessions as s')->join('peminjaman_saranas as p','p.id','=','s.peminjaman_id')
                ->where('s.fasilitas_id', $facilityId)->where('s.date', $s['date'])->whereIn('p.status', $active)
                ->when($ignoreId, fn($q) => $q->where('p.id','!=',$ignoreId))
                ->where('s.start','<',$s['end'])->where('s.end','>',$s['start'])->exists();
            // Historical records have a single session in the old columns.
            $legacy = PeminjamanSarana::where('fasilitas_id',$facilityId)->whereNull('tariff_snapshot')
                ->where('tanggal_peminjaman',$s['date'])->whereIn('status',$active)
                ->when($ignoreId, fn($q) => $q->where('id','!=',$ignoreId))
                ->where('jam_mulai','<',$s['end'])->where('jam_selesai','>',$s['start'])->exists();
            if ($conflict || $legacy) throw ValidationException::withMessages(['sessions'=>'Jadwal bertabrakan dengan pengajuan lain.']);
        }
    }

    public function save(PeminjamanSarana $booking, array $sessions): void
    {
        DB::table('peminjaman_sessions')->where('peminjaman_id',$booking->id)->delete();
        foreach ($sessions as $s) DB::table('peminjaman_sessions')->insert([
            'peminjaman_id'=>$booking->id, 'fasilitas_id'=>$booking->fasilitas_id,
            'date'=>$s['date'], 'start'=>$s['start'], 'end'=>$s['end'],
        ]);
    }
}
