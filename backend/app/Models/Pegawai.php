<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\SoftDeletes;

class Pegawai extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'id_pegawai', 'nip', 'nama', 'jabatan', 'unit_kerja', 
        'bidang', 'sub_bidang', 'pangkat_golongan', 'status_kepegawaian', 
        'tahun_masuk', 'tanggal_masuk', 'no_hp', 'email', 'keterangan'
    ];
}
