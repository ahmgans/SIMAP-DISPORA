<?php
namespace App\Services;

use Illuminate\Support\Facades\Log;

class MidtransClient
{
    public function request(string $method, string $path, ?array $body = null): array
    {
        $key = config('payments.midtrans_server_key');
        abort_unless($key, 503, 'Pembayaran online belum diaktifkan oleh pengelola.');
        $production = config('payments.midtrans_production');
        $prefix = $production ? 'Mid-server-' : 'SB-Mid-server-';
        abort_unless(is_string($key) && str_starts_with($key, $prefix) && strlen($key) > strlen($prefix),
            503, 'Konfigurasi pembayaran belum siap. Pengelola perlu mencocokkan Server Key dengan mode pembayaran.');
        $host = $method === 'POST'
            ? ($production ? 'https://app.midtrans.com' : 'https://app.sandbox.midtrans.com')
            : ($production ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com');
        $curl = curl_init($host.$path);
        curl_setopt_array($curl, [
            CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_CONNECTTIMEOUT => 10,
            // Local development tools set a dead proxy (127.0.0.1:9). Payments must reach Midtrans directly.
            CURLOPT_PROXY => '',
            CURLOPT_USERPWD => $key.':', CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => ['Accept: application/json','Content-Type: application/json'],
        ]);
        if ($body !== null) curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($body));
        $raw = curl_exec($curl);
        $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $error = curl_error($curl);
        curl_close($curl);
        $data = $raw === false ? null : json_decode($raw, true);
        if ($method === 'GET' && ($status === 404 || ($data['status_code'] ?? '') === '404')) return ['status_code'=>'404'];
        if (!($status >= 200 && $status < 300 && is_array($data))) {
            Log::warning('Midtrans request failed', [
                'method' => $method, 'path' => $path, 'http_status' => $status,
                'curl_error' => $error, 'response_status' => $data['status_code'] ?? null,
                'response_message' => $data['status_message'] ?? null,
            ]);
            abort(502, 'Gateway pembayaran belum dapat dihubungi. Silakan coba lagi.');
        }
        return $data;
    }
}
