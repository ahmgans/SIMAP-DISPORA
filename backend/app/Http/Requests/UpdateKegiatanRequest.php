<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class UpdateKegiatanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() && $this->user()->role === 'admin';
    }

    public function rules(): array
    {
        return [
            'kecamatan_id' => 'sometimes|required|exists:kecamatans,id',
            'nama_kegiatan' => 'sometimes|required|string|max:255',
            'bidang_kegiatan' => 'sometimes|required|in:Kewirausahaan,Seni Budaya,Teknologi & Inovasi,Kepemimpinan & Organisasi,Olahraga & Prestasi',
            'lokasi' => 'sometimes|required|string|max:255',
            'tanggal_mulai' => 'sometimes|required|date',
            'tanggal_selesai' => 'sometimes|required|date',
            'jumlah_peserta_total' => 'sometimes|required|integer|min:0',
            'jumlah_peserta_pemuda' => 'sometimes|required|integer|min:0',
            'status' => 'sometimes|required|in:terjadwal,berjalan,selesai,dibatalkan',
            'penanggung_jawab' => 'sometimes|required|string|max:255',
            'deskripsi' => 'sometimes|nullable|string',
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator) {
            $kegiatan = $this->route('kegiatanPemuda');
            if (!$kegiatan) {
                return;
            }

            $mulai = $this->input('tanggal_mulai', $kegiatan->tanggal_mulai->format('Y-m-d'));
            $selesai = $this->input('tanggal_selesai', $kegiatan->tanggal_selesai->format('Y-m-d'));
            if (strtotime($selesai) < strtotime($mulai)) {
                $validator->errors()->add('tanggal_selesai', 'Tanggal selesai harus sama atau setelah tanggal mulai kegiatan.');
            }

            $total = (int) $this->input('jumlah_peserta_total', $kegiatan->jumlah_peserta_total);
            $pemuda = (int) $this->input('jumlah_peserta_pemuda', $kegiatan->jumlah_peserta_pemuda);
            if ($pemuda > $total) {
                $validator->errors()->add('jumlah_peserta_pemuda', 'Jumlah peserta pemuda tidak boleh melebihi total peserta kegiatan.');
            }
        });
    }
}
