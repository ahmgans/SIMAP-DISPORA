<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KegiatanPemuda extends Model
{
    use HasFactory;

    protected $fillable = [
        'snapshot_id',
        'kecamatan_id',
        'nama_kegiatan',
        'bidang_kegiatan',
        'lokasi',
        'tanggal_mulai',
        'tanggal_selesai',
        'jumlah_peserta_total',
        'jumlah_peserta_pemuda',
        'status',
        'penanggung_jawab',
        'deskripsi',
        'created_by',
    ];

    protected $casts = [
        'tanggal_mulai' => 'date:Y-m-d',
        'tanggal_selesai' => 'date:Y-m-d',
        'jumlah_peserta_total' => 'integer',
        'jumlah_peserta_pemuda' => 'integer',
    ];

    public function kecamatan(): BelongsTo
    {
        return $this->belongsTo(Kecamatan::class);
    }

    public function pembuat(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
