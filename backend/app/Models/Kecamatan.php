<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kecamatan extends Model
{
    use HasFactory;

    protected $fillable = [
        'kode_wilayah',
        'nama_kecamatan',
        'luas_wilayah_km2',
        'jumlah_pemuda_terdata',
    ];

    protected $casts = [
        'luas_wilayah_km2' => 'float',
        'jumlah_pemuda_terdata' => 'integer',
    ];

    public function kegiatan(): HasMany
    {
        return $this->hasMany(KegiatanPemuda::class);
    }
}
