<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('app_snapshots');
    }

    public function down(): void
    {
        // Tabel snapshot lama tidak dibuat kembali karena data telah dipisah
        // menjadi record modul pada migrasi sebelumnya.
    }
};
