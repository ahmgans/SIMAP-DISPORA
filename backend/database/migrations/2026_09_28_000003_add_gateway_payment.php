<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->string('gateway_order_id')->nullable()->unique();
            $table->text('gateway_checkout_url')->nullable();
            $table->timestamp('gateway_checked_at')->nullable();
        });
    }
    public function down(): void {
        Schema::table('peminjaman_saranas', function (Blueprint $table) {
            $table->dropUnique(['gateway_order_id']);
            $table->dropColumn(['gateway_order_id','gateway_checkout_url','gateway_checked_at']);
        });
    }
};
