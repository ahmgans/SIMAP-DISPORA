<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Throwable;

class ProductionCheck extends Command
{
    protected $signature = 'simap:production-check';
    protected $description = 'Memastikan konfigurasi wajib SIMAP aman sebelum dipasang di hosting';

    public function handle(): int
    {
        $failures = [];
        $checks = [
            ['APP_ENV bernilai production', app()->environment('production')],
            ['APP_DEBUG nonaktif', config('app.debug') === false],
            ['APP_KEY Laravel valid', str_starts_with((string) config('app.key'), 'base64:')],
            ['APP_URL memakai domain HTTPS produksi', $this->isProductionUrl((string) config('app.url'))],
            ['DB_USERNAME bukan root', strtolower((string) config('database.connections.mysql.username')) !== 'root'],
            ['DB_PASSWORD kuat dan bukan placeholder', $this->isConfiguredSecret((string) config('database.connections.mysql.password'))],
            ['CORS tidak memakai wildcard', !in_array('*', config('cors.allowed_origins', []), true)],
            ['Semua origin CORS memakai domain HTTPS produksi', $this->allCorsOriginsUseHttps()],
            ['Token Sanctum memiliki masa berlaku', (int) config('sanctum.expiration') > 0],
            ['Midtrans memakai mode production', (bool) config('payments.midtrans_production')],
            ['MIDTRANS_SERVER_KEY sesuai mode production', str_starts_with((string) config('payments.midtrans_server_key'), 'Mid-server-')],
            ['SISAPOR_URL memakai domain HTTPS produksi', $this->isProductionUrl((string) config('payments.portal_url'))],
            ['Folder storage dapat ditulis', is_writable(storage_path())],
            ['Folder bootstrap/cache dapat ditulis', is_writable(base_path('bootstrap/cache'))],
        ];

        foreach ($checks as [$label, $passed]) {
            $this->line(($passed ? '<info>OK</info>   ' : '<error>GAGAL</error> ') . $label);
            if (!$passed) $failures[] = $label;
        }

        try {
            DB::connection()->getPdo();
            $this->line('<info>OK</info>   Koneksi database tersedia');
        } catch (Throwable $exception) {
            $this->line('<error>GAGAL</error> Koneksi database: ' . $exception->getMessage());
            $failures[] = 'Koneksi database gagal';
        }

        if ($failures !== []) {
            $this->newLine();
            $this->error('Belum siap produksi. Perbaiki ' . count($failures) . ' pemeriksaan di atas.');
            return self::FAILURE;
        }

        $this->newLine();
        $this->info('Konfigurasi backend siap dipasang di hosting.');
        return self::SUCCESS;
    }

    private function allCorsOriginsUseHttps(): bool
    {
        $origins = config('cors.allowed_origins', []);
        return $origins !== [] && collect($origins)->every(fn (string $origin): bool => $this->isProductionUrl($origin));
    }

    private function isProductionUrl(string $url): bool
    {
        $host = strtolower((string) parse_url($url, PHP_URL_HOST));
        return filter_var($url, FILTER_VALIDATE_URL)
            && parse_url($url, PHP_URL_SCHEME) === 'https'
            && $host !== ''
            && $host !== 'localhost'
            && !str_ends_with($host, '.localhost')
            && !str_contains($host, 'example.');
    }

    private function isConfiguredSecret(string $value): bool
    {
        $upper = strtoupper($value);
        return strlen($value) >= 12
            && !str_contains($upper, 'GANTI_DENGAN')
            && !str_contains($upper, 'CHANGEME');
    }
}
