<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PeminjamanSarana;
use App\Models\SaranaPrasarana;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Exceptions\HttpResponseException;

class PeminjamanAdminController extends Controller
{
    public function index()
    {
        $peminjaman = PeminjamanSarana::orderBy('created_at', 'desc')->get()->map(fn ($booking) => $this->adminResource($booking));
        return response()->json([
            'status' => 'success',
            'message' => 'Daftar peminjaman berhasil dimuat.',
            'data' => $peminjaman
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validatePayload($request);
        $validated['kode_pengajuan'] = 'SIMAP-' . date('YmdHis') . '-' . strtoupper(substr(uniqid(), -4));
        $validated['sumber'] = 'SIMAP';
        $validated['booking_status'] = PeminjamanSarana::BOOKING_WAITING_VERIFICATION;
        $validated['payment_status'] = PeminjamanSarana::PAYMENT_VERIFIED;
        $validated['payment_verified_at'] = now();

        $peminjaman = \Illuminate\Support\Facades\DB::transaction(function () use ($validated) {
            SaranaPrasarana::where('id_sarana',$validated['fasilitas_id'])->lockForUpdate()->first();
            $sessions = $validated['tariff_snapshot']['sessions'];
            app(\App\Services\BookingSessionService::class)->assertAvailable($validated['fasilitas_id'],$sessions);
            $booking = PeminjamanSarana::create($validated);
            app(\App\Services\BookingSessionService::class)->save($booking,$sessions);
            return $booking;
        });

        return response()->json([
            'status' => 'success',
            'message' => 'Peminjaman berhasil ditambahkan.',
            'data' => $peminjaman,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $peminjaman = PeminjamanSarana::find($id);
        if (!$peminjaman) {
            return response()->json(['status' => 'error', 'message' => 'Pengajuan tidak ditemukan'], 404);
        }

        return response()->json(['status'=>'error','message'=>'Riwayat tarif dan sesi tidak boleh ditimpa. Batalkan lalu buat pengajuan baru; perubahan status tersedia terpisah.'],422);
    }

    public function destroy($id)
    {
        $peminjaman = PeminjamanSarana::find($id);
        if (!$peminjaman) {
            return response()->json(['status' => 'error', 'message' => 'Pengajuan tidak ditemukan'], 404);
        }

        $peminjaman->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Peminjaman berhasil dihapus.',
            'data' => null,
        ]);
    }

    public function show($id)
    {
        $peminjaman = PeminjamanSarana::find($id);
        
        if (!$peminjaman) {
            return response()->json([
                'status' => 'error',
                'message' => 'Pengajuan tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $this->adminResource($peminjaman)
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:APPROVED,REJECTED,CANCELLED,COMPLETED,WAITING_VERIFICATION,disetujui,ditolak,dibatalkan,menunggu_verifikasi,selesai',
            'catatan_admin' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        $bookingStatus = $this->normalizeBookingStatus($request->status);
        if ($bookingStatus === PeminjamanSarana::BOOKING_REJECTED && !trim((string) $request->catatan_admin)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Alasan penolakan wajib diisi.',
                'errors' => ['catatan_admin' => ['Alasan penolakan wajib diisi.']],
            ], 422);
        }
        $peminjaman = DB::transaction(function () use ($id, $bookingStatus, $request) {
            $peminjaman = PeminjamanSarana::query()->lockForUpdate()->find($id);
            if (!$peminjaman) return null;

            if ($bookingStatus === PeminjamanSarana::BOOKING_APPROVED) {
                if ($peminjaman->payment_status !== PeminjamanSarana::PAYMENT_VERIFIED) {
                    throw \Illuminate\Validation\ValidationException::withMessages([
                        'status' => 'Verifikasi pembayaran sebelum menyetujui peminjaman.',
                    ]);
                }
                SaranaPrasarana::where('id_sarana', $peminjaman->fasilitas_id)->lockForUpdate()->first();
                $sessions = DB::table('peminjaman_sessions')
                    ->where('peminjaman_id', $peminjaman->id)
                    ->get(['date', 'start', 'end'])->map(fn ($row) => (array) $row)->all();
                if (!$sessions) {
                    $sessions = [[
                        'date' => (string) $peminjaman->tanggal_peminjaman,
                        'start' => substr((string) $peminjaman->jam_mulai, 0, 5),
                        'end' => substr((string) $peminjaman->jam_selesai, 0, 5),
                    ]];
                }
                app(\App\Services\BookingSessionService::class)
                    ->assertAvailable($peminjaman->fasilitas_id, $sessions, $peminjaman->id);
            }

            $peminjaman->update([
                'status' => $this->legacyStatus($bookingStatus),
                'booking_status' => $bookingStatus,
                'catatan_admin' => $request->catatan_admin,
                'admin_id' => (string) $request->user()->id,
                'waktu_keputusan' => now(),
            ]);
            return $peminjaman->fresh();
        });

        if (!$peminjaman) {
            return response()->json(['status' => 'error', 'message' => 'Pengajuan tidak ditemukan'], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Status pengajuan berhasil diperbarui',
            'data' => $peminjaman
        ]);
    }

    public function verifyPayment(Request $request, $id)
    {
        $peminjaman = PeminjamanSarana::find($id);
        if (!$peminjaman) {
            return response()->json(['status' => 'error', 'message' => 'Pengajuan tidak ditemukan'], 404);
        }
        $request->validate(['status' => 'required|in:VERIFIED,FAILED']);
        if ($peminjaman->gateway_order_id || $peminjaman->sumber === 'SISAPOR') {
            return response()->json(['status'=>'error','message'=>'Pembayaran portal diverifikasi otomatis oleh gateway.'],422);
        }
        if ($peminjaman->payment_status !== PeminjamanSarana::PAYMENT_PAID ||
            in_array($peminjaman->status, ['disetujui','ditolak','dibatalkan','selesai'], true)) {
            return response()->json(['status'=>'error','message'=>'Tidak ada pembayaran yang dapat diverifikasi untuk pengajuan ini.'],422);
        }
        $verified = $request->status === PeminjamanSarana::PAYMENT_VERIFIED;
        $peminjaman->update([
            'payment_status' => $request->status,
            'booking_status' => $verified
                ? PeminjamanSarana::BOOKING_WAITING_VERIFICATION
                : PeminjamanSarana::BOOKING_WAITING_PAYMENT,
            'payment_verified_at' => $verified ? now() : null,
        ]);
        return response()->json([
            'status' => 'success',
            'message' => $verified ? 'Pembayaran berhasil diverifikasi.' : 'Pembayaran ditandai gagal.',
            'data' => $peminjaman->fresh(),
        ]);
    }

    public function paymentProof($id)
    {
        $booking = PeminjamanSarana::findOrFail($id);
        abort_unless($booking->payment_proof_path && \Illuminate\Support\Facades\Storage::disk('local')->exists($booking->payment_proof_path), 404);
        return \Illuminate\Support\Facades\Storage::disk('local')->response($booking->payment_proof_path);
    }

    public function document($id, int $document)
    {
        $booking = PeminjamanSarana::findOrFail($id);
        $documents = $booking->dokumen_pendukung;
        abort_unless(is_array($documents) && isset($documents[$document]['path']), 404);
        $path = $documents[$document]['path'];
        abort_unless(Storage::disk('local')->exists($path), 404);
        return Storage::disk('local')->download($path, $documents[$document]['name'] ?? basename($path));
    }

    private function adminResource(PeminjamanSarana $booking): array
    {
        return array_merge($booking->toArray(), [
            'dokumen_pendukung' => array_map(
                fn (array $document, int $index) => [
                    'name' => $document['name'] ?? 'Dokumen pendukung',
                    'download_index' => $index,
                ],
                is_array($booking->dokumen_pendukung) ? $booking->dokumen_pendukung : [],
                array_keys(is_array($booking->dokumen_pendukung) ? $booking->dokumen_pendukung : [])
            ),
        ]);
    }

    private function validatePayload(Request $request, $ignoreId = null): array
    {
        $validated = $request->validate([
            'fasilitas_id' => 'required|string|max:100',
            'fasilitas_nama' => 'required|string|max:255',
            'nama_peminjam' => 'required|string|max:255',
            'instansi' => 'nullable|string|max:255',
            'nomor_telepon' => 'required|string|max:20',
            'tanggal_peminjaman' => 'required|date',
            'jam_mulai' => 'required|date_format:H:i',
            'jam_selesai' => 'required|date_format:H:i|after:jam_mulai',
            'keperluan' => 'required|string',
            'jumlah_peserta' => 'required|integer|min:0',
            'status' => 'required|in:disetujui,ditolak,dibatalkan,menunggu_verifikasi,selesai',
            'catatan_admin' => 'nullable|string',
            'tariff_rule_id' => 'required|string',
            'tariff_version' => 'required|string',
            'usage' => 'required|array',
            'usage.sessions' => 'required|array|min:1|max:366',
            'usage.sessions.*.date' => 'required|date_format:Y-m-d',
            'usage.sessions.*.start' => 'required|date_format:H:i',
            'usage.sessions.*.end' => 'required|date_format:H:i',
        ]);

        $sarana = SaranaPrasarana::where('id_sarana', $validated['fasilitas_id'])->first();
        if (!$sarana) {
            throw new HttpResponseException(response()->json([
                'status' => 'error',
                'message' => 'Fasilitas tidak ditemukan.',
            ], 422));
        }

        $quote = app(\App\Services\TariffService::class)->official($sarana, array_merge((array) $request->input('usage',[]), [
            'tariff_rule_id'=>$request->input('tariff_rule_id'),'tariff_version'=>$request->input('tariff_version'),
        ]));
        // Multi-session creation uses the public service; admin updates must not discard sessions.
        if (count($quote['sessions']) !== 1) throw \Illuminate\Validation\ValidationException::withMessages(['usage'=>'Gunakan alur SISAPOR untuk beberapa sesi.']);
        $first = $quote['sessions'][0];
        $validated['tanggal_peminjaman'] = $first['date'];
        $validated['jam_mulai'] = $first['start'];
        $validated['jam_selesai'] = $first['end'];
        $validated['fasilitas_nama'] = $sarana->nama_fasilitas;
        $validated['tarif_per_jam'] = null;
        $validated['biaya_sewa'] = $quote['total'];
        $validated['tariff_rule_id'] = $quote['rule']['id'];
        $validated['tariff_version'] = $quote['rule']['version'];
        $validated['tariff_snapshot'] = $quote;
        $validated['usage_parameters'] = $request->input('usage');
        unset($validated['usage']);
        app(\App\Services\BookingSessionService::class)->assertAvailable($sarana->id_sarana,$quote['sessions'],$ignoreId);

        $conflict = PeminjamanSarana::query()
            ->where('fasilitas_id', $validated['fasilitas_id'])
            ->where('tanggal_peminjaman', $validated['tanggal_peminjaman'])
            ->whereIn('status', [self::pendingStatus(), PeminjamanSarana::STATUS_DISETUJUI])
            ->when($ignoreId, function ($query) use ($ignoreId) {
                $query->where('id', '!=', $ignoreId);
            })
            ->where('jam_mulai', '<', $validated['jam_selesai'])
            ->where('jam_selesai', '>', $validated['jam_mulai'])
            ->exists();

        if ($conflict) {
            throw new HttpResponseException(response()->json([
                'status' => 'error',
                'message' => 'Jadwal bertabrakan dengan pengajuan lain.',
            ], 409));
        }

        return $validated;
    }

    private static function pendingStatus(): string
    {
        return PeminjamanSarana::STATUS_MENUNGGU;
    }

    private function normalizeBookingStatus(string $status): string
    {
        return ['disetujui'=>PeminjamanSarana::BOOKING_APPROVED,'APPROVED'=>PeminjamanSarana::BOOKING_APPROVED,
            'ditolak'=>PeminjamanSarana::BOOKING_REJECTED,'REJECTED'=>PeminjamanSarana::BOOKING_REJECTED,
            'dibatalkan'=>PeminjamanSarana::BOOKING_CANCELLED,'CANCELLED'=>PeminjamanSarana::BOOKING_CANCELLED,
            'selesai'=>PeminjamanSarana::BOOKING_COMPLETED,'COMPLETED'=>PeminjamanSarana::BOOKING_COMPLETED][$status] ?? PeminjamanSarana::BOOKING_WAITING_VERIFICATION;
    }

    private function legacyStatus(string $bookingStatus): string
    {
        return [
            PeminjamanSarana::BOOKING_APPROVED => PeminjamanSarana::STATUS_DISETUJUI,
            PeminjamanSarana::BOOKING_REJECTED => PeminjamanSarana::STATUS_DITOLAK,
            PeminjamanSarana::BOOKING_CANCELLED => PeminjamanSarana::STATUS_DIBATALKAN,
            PeminjamanSarana::BOOKING_COMPLETED => PeminjamanSarana::STATUS_SELESAI,
        ][$bookingStatus] ?? PeminjamanSarana::STATUS_MENUNGGU;
    }
}
