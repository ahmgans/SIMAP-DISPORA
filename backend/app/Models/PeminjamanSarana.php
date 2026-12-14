<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PeminjamanSarana extends Model
{
    use HasFactory;

    protected $table = 'peminjaman_saranas';

    protected $guarded = ['id'];
    protected $hidden = ['payment_proof_path','gateway_checkout_url','dokumen_pendukung'];
    protected $appends = ['has_payment_proof'];

    public function getHasPaymentProofAttribute(): bool
    {
        return !empty($this->payment_proof_path);
    }

    protected $casts = [
        'tariff_snapshot' => 'array',
        'usage_parameters' => 'array',
        'dokumen_pendukung' => 'array',
        'tarif_per_jam' => 'float',
        'biaya_sewa' => 'float',
        'paid_at' => 'datetime',
        'payment_verified_at' => 'datetime',
        'gateway_checked_at' => 'datetime',
    ];

    const STATUS_MENUNGGU = 'menunggu_verifikasi';
    const STATUS_DISETUJUI = 'disetujui';
    const STATUS_DITOLAK = 'ditolak';
    const STATUS_DIBATALKAN = 'dibatalkan';
    const STATUS_SELESAI = 'selesai';

    public const BOOKING_WAITING_PAYMENT = 'WAITING_PAYMENT';
    public const BOOKING_WAITING_VERIFICATION = 'WAITING_VERIFICATION';
    public const BOOKING_APPROVED = 'APPROVED';
    public const BOOKING_REJECTED = 'REJECTED';
    public const BOOKING_COMPLETED = 'COMPLETED';
    public const BOOKING_CANCELLED = 'CANCELLED';

    public const PAYMENT_UNPAID = 'UNPAID';
    public const PAYMENT_PENDING = 'PENDING';
    public const PAYMENT_PAID = 'PAID';
    public const PAYMENT_VERIFIED = 'VERIFIED';
    public const PAYMENT_FAILED = 'FAILED';
    public const PAYMENT_EXPIRED = 'EXPIRED';
}
