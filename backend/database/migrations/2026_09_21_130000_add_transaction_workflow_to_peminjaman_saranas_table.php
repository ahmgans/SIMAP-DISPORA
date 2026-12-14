<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->string('booking_status')->default('WAITING_PAYMENT')->after('status');
            $table->string('payment_status')->default('UNPAID')->after('booking_status');
            $table->string('payment_method')->nullable()->after('payment_status');
            $table->string('payment_reference')->nullable()->after('payment_method');
            $table->timestamp('paid_at')->nullable()->after('payment_reference');
            $table->timestamp('payment_verified_at')->nullable()->after('paid_at');
            $table->text('dokumen_pendukung')->nullable()->after('catatan_admin');
        });
    }

    public function down(): void
    {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->dropColumn([
                'booking_status', 'payment_status', 'payment_method', 'payment_reference',
                'paid_at', 'payment_verified_at', 'dokumen_pendukung'
            ]);
        });
    }
};