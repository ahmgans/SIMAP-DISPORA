<?php
namespace App\Services;

use App\Models\PeminjamanSarana;
use Illuminate\Support\Facades\DB;

class GatewayPaymentService
{
    public function checkout(string $code): array
    {
        abort_unless(config('payments.midtrans_server_key'),503,'Pembayaran online belum diaktifkan oleh pengelola.');
        DB::transaction(function () use ($code) {
            $booking = PeminjamanSarana::where('kode_pengajuan',$code)->lockForUpdate()->firstOrFail();
            if (!$booking->gateway_order_id) {
                $booking->update(['gateway_order_id'=>'SISAPOR-'.$booking->kode_pengajuan]);
            }
        });
        return DB::transaction(function () use ($code) {
            $booking = PeminjamanSarana::where('kode_pengajuan',$code)->lockForUpdate()->firstOrFail();
            abort_unless($booking->tariff_snapshot && $booking->biaya_sewa > 0,422,'Tagihan belum tersedia.');
            abort_unless($booking->status === 'menunggu_verifikasi' && $booking->payment_status !== 'VERIFIED',422,'Pengajuan ini tidak menerima pembayaran baru.');
            abort_if(in_array($booking->payment_status,['FAILED','EXPIRED'],true),422,'Pembayaran berakhir. Silakan buat pengajuan baru.');
            if (!$booking->gateway_checkout_url) {
                // A deterministic order prevents duplicate charges if a gateway response is lost.
                $order = $booking->gateway_order_id ?: 'SISAPOR-'.$booking->kode_pengajuan;
                $result = app(MidtransClient::class)->request('POST','/snap/v1/transactions',[
                    'transaction_details'=>['order_id'=>$order,'gross_amount'=>(int) $booking->biaya_sewa],
                    'customer_details'=>['first_name'=>$booking->nama_peminjam,'phone'=>$booking->nomor_telepon],
                    'enabled_payments'=>['gopay','other_qris'],
                    'callbacks'=>['finish'=>rtrim(config('payments.portal_url'),'/').'/?payment='.$booking->kode_pengajuan.'#cek'],
                    'credit_card'=>['secure'=>true],
                ]);
                $url = $result['redirect_url'] ?? '';
                $expectedHost = config('payments.midtrans_production') ? 'app.midtrans.com' : 'app.sandbox.midtrans.com';
                abort_unless(parse_url($url,PHP_URL_SCHEME)==='https' && parse_url($url,PHP_URL_HOST)===$expectedHost,502,'Alamat checkout gateway tidak valid.');
                $booking->update(['gateway_order_id'=>$order,'gateway_checkout_url'=>$url,'payment_status'=>'PENDING']);
            }
            return ['checkout_url'=>$booking->gateway_checkout_url,'sandbox'=>!config('payments.midtrans_production')];
        });
    }

    public function refresh(PeminjamanSarana $booking, bool $force = false): void
    {
        if (!$booking->gateway_order_id || $booking->payment_status === 'VERIFIED') return;
        if (!$force && $booking->gateway_checked_at && $booking->gateway_checked_at->gt(now()->subSeconds(10))) return;
        $data = app(MidtransClient::class)->request('GET','/v2/'.rawurlencode($booking->gateway_order_id).'/status');
        if (($data['status_code'] ?? '') === '404') {
            $booking->update(['gateway_checked_at'=>now()]);
            return;
        }
        abort_unless(($data['order_id'] ?? '') === $booking->gateway_order_id &&
            is_numeric($data['gross_amount'] ?? null) &&
            round((float)$data['gross_amount']*100) === round($booking->biaya_sewa*100),422,'Data pembayaran tidak sesuai tagihan.');
        DB::transaction(function () use ($booking,$data) {
            $locked = PeminjamanSarana::whereKey($booking->id)->lockForUpdate()->firstOrFail();
            if ($locked->payment_status === 'VERIFIED') return;
            $state = $data['transaction_status'] ?? '';
            $updates = ['gateway_checked_at'=>now()];
            if (in_array($state,['settlement','capture'],true) && ($data['status_code'] ?? '') === '200' &&
                (!isset($data['fraud_status']) || $data['fraud_status'] === 'accept')) {
                $updates += ['payment_status'=>'VERIFIED','payment_method'=>$data['payment_type'] ?? null,
                    'payment_reference'=>$data['transaction_id'] ?? $locked->gateway_order_id,
                    'paid_at'=>now(),'payment_verified_at'=>now()];
                // Payment never reverses a cancellation/rejection or approves the reservation.
                if ($locked->status === 'menunggu_verifikasi') $updates['booking_status']='WAITING_VERIFICATION';
            } elseif (in_array($state,['expire','cancel','deny','failure'],true)) {
                $updates['payment_status']=$state==='expire'?'EXPIRED':'FAILED';
                if ($locked->status === 'menunggu_verifikasi') $updates += ['status'=>'dibatalkan','booking_status'=>'CANCELLED'];
            }
            $locked->update($updates);
        });
        $booking->refresh();
    }

    public function notification(array $data): void
    {
        $key = config('payments.midtrans_server_key');
        abort_unless($key,503,'Gateway belum dikonfigurasi.');
        $signature = hash('sha512',($data['order_id'] ?? '').($data['status_code'] ?? '').($data['gross_amount'] ?? '').$key);
        abort_unless(is_string($data['signature_key'] ?? null) && hash_equals($signature,$data['signature_key']),403,'Notifikasi pembayaran tidak valid.');
        $booking = PeminjamanSarana::where('gateway_order_id',$data['order_id'] ?? '')->firstOrFail();
        // Read status from Midtrans: browser parameters and unsigned payload fields are never trusted.
        $this->refresh($booking,true);
    }
}
