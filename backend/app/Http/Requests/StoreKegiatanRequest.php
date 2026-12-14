<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;

class StoreKegiatanRequest extends FormRequest
{
    /**
     * Authorize request: HANYA role admin yang boleh membuat kegiatan baru
     */
    public function authorize(): bool
    {
        return $this->user() && $this->user()->role === 'admin';
    }

    public function rules(): array
    {
        return [
            'kecamatan_id' => 'required|exists:kecamatans,id',
            'nama_kegiatan' => 'required|string|max:255',
            'bidang_kegiatan' => 'required|in:Kewirausahaan,Seni Budaya,Teknologi & Inovasi,Kepemimpinan & Organisasi,Olahraga & Prestasi',
            'lokasi' => 'required|string|max:255',
            'tanggal_mulai' => 'required|date',
            'tanggal_selesai' => 'required|date|after_or_equal:tanggal_mulai',
            'jumlah_peserta_total' => 'required|integer|min:0',
            'jumlah_peserta_pemuda' => 'required|integer|min:0|lte:jumlah_peserta_total',
            'status' => 'required|in:terjadwal,berjalan,selesai,dibatalkan',
            'penanggung_jawab' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'jumlah_peserta_pemuda.lte' => 'Jumlah peserta pemuda tidak boleh melebihi total peserta kegiatan.',
            'tanggal_selesai.after_or_equal' => 'Tanggal selesai harus sama atau setelah tanggal mulai kegiatan.',
            'kecamatan_id.exists' => 'Kecamatan yang dipilih tidak terdaftar di sistem master wilayah.',
            'bidang_kegiatan.in' => 'Bidang kegiatan harus salah satu dari 5 pilar DISPORA.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'status' => 'error',
            'message' => 'Validasi gagal: Harap periksa kembali isian form Anda.',
            'errors' => $validator->errors(),
        ], 422));
    }
}
