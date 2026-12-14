<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Token yang dibuat sebelum kebijakan kedaluwarsa tidak memiliki expires_at.
        // Cabut semuanya satu kali agar setiap pengguna login ulang dengan token baru.
        if (Schema::hasTable('personal_access_tokens')) {
            DB::table('personal_access_tokens')->delete();
        }
    }

    public function down(): void
    {
        // Token yang telah dicabut tidak dapat dan tidak boleh dipulihkan.
    }
};
