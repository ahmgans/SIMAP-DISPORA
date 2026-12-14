<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('kegiatan_pemudas', function (Blueprint $table) {
            $table->string('snapshot_id')->nullable()->unique()->after('id');
        });
    }

    public function down(): void
    {
        Schema::table('kegiatan_pemudas', function (Blueprint $table) {
            $table->dropUnique(['snapshot_id']);
            $table->dropColumn('snapshot_id');
        });
    }
};
