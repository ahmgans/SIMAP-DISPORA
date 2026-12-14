<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class PaymentCheck extends Command
{
    protected $signature = 'payments:check';
    protected $description = 'Periksa konfigurasi Midtrans tanpa menampilkan kunci atau membuat transaksi';

    public function handle(): int
    {
        $production = (bool) config('payments.midtrans_production');
        $key = (string) config('payments.midtrans_server_key');
        $prefix = $production ? 'Mid-server-' : 'SB-Mid-server-';
        $validKey = strpos($key, $prefix) === 0 && strlen($key) > strlen($prefix);
        $portal = (string) config('payments.portal_url');
        $backend = rtrim((string) config('app.url'), '/');

        $this->info('Mode: '.($production ? 'Production' : 'Sandbox'));
        $this->line('Metode checkout baru: GoPay dan QRIS');
        $this->line('Server Key: '.($key === '' ? 'belum diisi' : ($validKey ? 'format sesuai mode (belum diverifikasi ke Midtrans)' : 'format tidak sesuai mode; periksa Settings > Access Keys')));
        $this->line('Portal (SISAPOR_URL): '.$portal);
        $this->line('Payment Notification URL berdasarkan APP_URL: '.$backend.'/api/payments/midtrans/notification');

        $publicBackend = $this->isPublicHttps($backend);
        $validPortal = filter_var($portal, FILTER_VALIDATE_URL)
            && in_array(parse_url($portal, PHP_URL_SCHEME), ['http', 'https'], true);
        if (!$publicBackend) {
            $this->warn('Notifikasi otomatis membutuhkan URL backend HTTPS publik. Untuk sandbox lokal, isi URL tunnel pada dashboard Midtrans.');
        }
        if (!$validPortal || ($production && !$this->isPublicHttps($portal))) {
            $this->warn('Periksa SISAPOR_URL: harus alamat portal yang dapat dibuka pengguna; produksi memakai HTTPS publik.');
        }
        $this->line('Pemeriksaan ini hanya membaca konfigurasi; aktivasi merchant, kunci, DNS, dan pengiriman webhook belum diuji.');

        return $validKey && $validPortal && (!$production || ($publicBackend && $this->isPublicHttps($portal))) ? 0 : 1;
    }

    private function isPublicHttps(string $url): bool
    {
        $host = parse_url($url, PHP_URL_HOST);
        if (!filter_var($url, FILTER_VALIDATE_URL) || parse_url($url, PHP_URL_SCHEME) !== 'https' || !$host) return false;
        $host = strtolower(trim($host, '[]'));
        if ($host === 'localhost' || substr($host, -10) === '.localhost') return false;
        if (filter_var($host, FILTER_VALIDATE_IP)) {
            return (bool) filter_var($host, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE);
        }
        return strpos($host, '.') !== false;
    }
}
