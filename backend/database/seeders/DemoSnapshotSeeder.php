<?php

namespace Database\Seeders;

use App\Models\User;
use App\Services\SnapshotKegiatanSyncService;
use App\Services\ModuleDataStore;
use Illuminate\Database\Seeder;

class DemoSnapshotSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('demo_snapshot.json');
        if (!is_file($path)) {
            throw new \RuntimeException('File demo_snapshot.json tidak ditemukan.');
        }

        $payload = json_decode(file_get_contents($path), true, 512, JSON_THROW_ON_ERROR);
        if (!is_array($payload) || !isset($payload['kegiatanList'])) {
            throw new \RuntimeException('Snapshot demo tidak valid.');
        }

        $userId = User::where('username', 'admin_dispora')->value('id');
        app(ModuleDataStore::class)->write($payload, 1, 0, $userId);
        app(SnapshotKegiatanSyncService::class)->sync($payload, $userId);
    }
}
