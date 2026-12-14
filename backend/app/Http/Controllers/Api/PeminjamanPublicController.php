<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PeminjamanSarana;
use App\Models\SaranaPrasarana;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class PeminjamanPublicController extends Controller
{
    public function catalog()
    {
        return response()->json(['status'=>'success','data'=>app(\App\Services\TariffService::class)->catalog()]);
    }

    public function getSarana()
    {
        $service = app(\App\Services\TariffService::class);
        $facilities = SaranaPrasarana::all()->map(function ($facility) use ($service) {
            $data = $facility->toArray();
            $data['status'] = app(\App\Services\FacilityAvailabilityService::class)->status($facility);
            unset($data['tarif_per_jam']);
            $data['tariff_binding'] = $service->binding($facility);
            $data['tariff_status'] = $data['tariff_binding'] ? 'verified_mapping' : 'needs_verification';
            return $data;
        });
        return response()->json(['status'=>'success','data'=>$facilities]);
    }

    public function schedule(Request $request)
    {
        $v = $request->validate(['fasilitas_id'=>'required|string|max:100','tanggal'=>'required|date_format:Y-m-d']);
        $active = [PeminjamanSarana::STATUS_MENUNGGU,PeminjamanSarana::STATUS_DISETUJUI];
        $rows = DB::table('peminjaman_sessions as s')->join('peminjaman_saranas as p','p.id','=','s.peminjaman_id')
            ->where('s.fasilitas_id',$v['fasilitas_id'])->where('s.date',$v['tanggal'])->whereIn('p.status',$active)
            ->get(['s.start as jam_mulai','s.end as jam_selesai','p.status']);
        $legacy = PeminjamanSarana::where('fasilitas_id',$v['fasilitas_id'])->where('tanggal_peminjaman',$v['tanggal'])
            ->whereNull('tariff_snapshot')->whereIn('status',$active)->get(['jam_mulai','jam_selesai','status']);
        return response()->json(['status'=>'success','data'=>$rows->concat($legacy)->sortBy('jam_mulai')->values()]);
    }

    public function store(Request $request)
    {
        // Multipart uploads carry usage as JSON. Decode before normal validation.
        if (is_string($request->input('usage'))) $request->merge(['usage'=>json_decode($request->input('usage'),true)]);
        $v = $request->validate([
            'fasilitas_id'=>'required|string|max:100',
            'nama_peminjam'=>'required|string|max:255','instansi'=>'nullable|string|max:255',
            'email'=>'nullable|email|max:255','nomor_telepon'=>'required|string|max:20',
            'keperluan'=>'required|string','jumlah_peserta'=>'required|integer|min:1',
            'tariff_rule_id'=>'required|string','tariff_version'=>'required|string',
            'usage'=>'required|array','usage.sessions'=>'required|array|min:1|max:366',
            'usage.sessions.*.date'=>'required|date_format:Y-m-d',
            'usage.sessions.*.start'=>'required|date_format:H:i',
            'usage.sessions.*.end'=>'required|date_format:H:i',
            'usage.ticket_people'=>'nullable|integer|min:1|max:100000',
            'usage.courts'=>'nullable|integer|min:1|max:100000',
            'usage.periods'=>'nullable|integer|min:1|max:100000',
            'dokumen_pendukung'=>'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240',
        ]);
        $booking = DB::transaction(function () use ($request,$v) {
            // Serialise reservations for the same facility before checking every session.
            $facility = SaranaPrasarana::where('id_sarana',$v['fasilitas_id'])->where('status','Tersedia')->lockForUpdate()->first();
            if (!$facility) throw \Illuminate\Validation\ValidationException::withMessages(['fasilitas_id'=>'Fasilitas tidak tersedia.']);
            $input = array_merge($v['usage'], ['tariff_rule_id'=>$v['tariff_rule_id'],'tariff_version'=>$v['tariff_version']]);
            $quote = app(\App\Services\TariffService::class)->official($facility,$input);
            $sessions = $quote['sessions'];
            app(\App\Services\BookingSessionService::class)->assertAvailable($facility->id_sarana,$sessions);
            $first = $sessions[0];
            $documentPath = $request->hasFile('dokumen_pendukung') ? $request->file('dokumen_pendukung')->store('peminjaman-dokumen','local') : null;
            $booking = PeminjamanSarana::create([
                'kode_pengajuan'=>'UPT-'.now('Asia/Jakarta')->format('Ymd').'-'.strtoupper(bin2hex(random_bytes(6))),
                'fasilitas_id'=>$facility->id_sarana,'fasilitas_nama'=>$facility->nama_fasilitas,
                'nama_peminjam'=>$v['nama_peminjam'],'nomor_telepon'=>$v['nomor_telepon'],
                'instansi'=>$v['instansi'] ?? null,'email'=>$v['email'] ?? null,'keperluan'=>$v['keperluan'],
                'jumlah_peserta'=>$v['jumlah_peserta'],'tanggal_peminjaman'=>$first['date'],
                'jam_mulai'=>$first['start'],'jam_selesai'=>$first['end'],
                'pola_peminjaman'=>$quote['unit_label'],'durasi'=>$quote['units'],
                'tarif_per_jam'=>null,'biaya_sewa'=>$quote['total'],
                'tariff_rule_id'=>$v['tariff_rule_id'],'tariff_version'=>$v['tariff_version'],
                'tariff_snapshot'=>$quote,'usage_parameters'=>$v['usage'],
                'status'=>PeminjamanSarana::STATUS_MENUNGGU,
                'booking_status'=>PeminjamanSarana::BOOKING_WAITING_PAYMENT,
                'payment_status'=>PeminjamanSarana::PAYMENT_UNPAID,'sumber'=>'SISAPOR',
                'dokumen_pendukung'=>$documentPath ? [['name'=>$request->file('dokumen_pendukung')->getClientOriginalName(),'path'=>$documentPath]] : null,
            ]);
            app(\App\Services\BookingSessionService::class)->save($booking,$sessions);
            return $booking;
        });
        return response()->json(['status'=>'success','message'=>'Pengajuan tersimpan; tarif dihitung ulang server.','data'=>$this->receipt($booking)],201);
    }

    private function receipt(PeminjamanSarana $booking): array
    {
        return [
            'id'=>$booking->id,'kode_pengajuan'=>$booking->kode_pengajuan,'fasilitas_nama'=>$booking->fasilitas_nama,
            'tanggal'=>$booking->tanggal_peminjaman,'jam_mulai'=>substr($booking->jam_mulai,0,5),'jam_selesai'=>substr($booking->jam_selesai,0,5),
            'status'=>$booking->status,'booking_status'=>$booking->booking_status,'payment_status'=>$booking->payment_status,
            'has_payment_proof'=>$booking->has_payment_proof,
            'tariff_snapshot'=>$booking->tariff_snapshot,'tariff_rule_id'=>$booking->tariff_rule_id,'tariff_version'=>$booking->tariff_version,
            'tariff_status'=>$booking->tariff_snapshot ? 'validated' : 'legacy_unverified',
            'biaya_sewa'=>$booking->biaya_sewa,'usage_parameters'=>$booking->usage_parameters,'jumlah_peserta'=>$booking->jumlah_peserta,
            'catatan_admin'=>$booking->catatan_admin,'dokumen_pendukung'=>array_map(
                fn (array $document) => ['name' => $document['name'] ?? 'Dokumen pendukung'],
                $this->documents($booking)
            ),
        ];
    }

    public function show($kodePengajuan)
    {
        $booking = PeminjamanSarana::where('kode_pengajuan',$kodePengajuan)->first();
        if (!$booking) return response()->json(['status'=>'error','message'=>'Pengajuan tidak ditemukan'],404);
        return response()->json(['status'=>'success','data'=>$this->receipt($booking)]);
    }

    public function pay(Request $request, string $kodePengajuan)
    {
        return response()->json(['status'=>'success','data'=>app(\App\Services\GatewayPaymentService::class)->checkout($kodePengajuan)]);
    }

    public function paymentStatus(string $kodePengajuan)
    {
        $booking = PeminjamanSarana::where('kode_pengajuan',$kodePengajuan)->firstOrFail();
        app(\App\Services\GatewayPaymentService::class)->refresh($booking);
        return response()->json(['status'=>'success','data'=>$this->receipt($booking)]);
    }

    public function paymentNotification(Request $request)
    {
        app(\App\Services\GatewayPaymentService::class)->notification($request->all());
        return response()->json(['status'=>'success']);
    }

    private function documents(PeminjamanSarana $peminjaman): array
    {
        $documents = $peminjaman->dokumen_pendukung;
        return is_array($documents) ? $documents : [];
    }
}
