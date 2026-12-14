<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Storage;

return new class extends Migration
{
    public function up(): void
    {
        foreach (Storage::disk('public')->allFiles('peminjaman-dokumen') as $path) {
            if (!Storage::disk('local')->exists($path)) {
                Storage::disk('local')->put($path, Storage::disk('public')->get($path));
            }
            Storage::disk('public')->delete($path);
        }
        Storage::disk('public')->deleteDirectory('peminjaman-dokumen');
    }

    public function down(): void
    {
        // Dokumen pribadi sengaja tidak dikembalikan ke direktori publik.
    }
};
