<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SaranaPrasarana extends Model
{
    use HasFactory;

    protected $fillable = [
        'id_sarana',
        'nama_fasilitas',
        'jenis_fasilitas',
        'tipe',
        'lokasi',
        'kecamatan',
        'kapasitas',
        'kondisi',
        'status',
        'tarif_per_jam',
        'fasilitas_pendukung',
        'penanggung_jawab',
        'kontak_pj',
        'keterangan',
        'dokumentasi_url'
    ];
}
