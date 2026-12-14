<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SaranaPrasarana;
use Illuminate\Http\Request;

class SaranaAdminController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data' => SaranaPrasarana::all()->map(function ($facility) {
                $data = $facility->toArray();
                $data['status'] = app(\App\Services\FacilityAvailabilityService::class)->status($facility);
                return $data;
            })
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        if (empty($data['id_sarana'])) {
            $data['id_sarana'] = 'SAR-' . strtoupper(substr(uniqid(), -5));
        }

        $sarana = SaranaPrasarana::create($data);

        return response()->json(['status' => 'success', 'message' => 'Fasilitas berhasil ditambahkan', 'data' => $sarana], 201);
    }

    public function update(Request $request, $id)
    {
        $sarana = SaranaPrasarana::where('id_sarana', $id)->first();

        if (!$sarana) {
            return response()->json(['status' => 'error', 'message' => 'Data tidak ditemukan'], 404);
        }

        $sarana->update($this->validated($request, true));

        return response()->json(['status' => 'success', 'message' => 'Fasilitas berhasil diperbarui', 'data' => $sarana]);
    }

    public function destroy($id)
    {
        $sarana = SaranaPrasarana::where('id_sarana', $id)->first();

        if (!$sarana) {
            return response()->json(['status' => 'error', 'message' => 'Data tidak ditemukan'], 404);
        }

        $sarana->delete();

        return response()->json(['status' => 'success', 'message' => 'Fasilitas berhasil dihapus', 'data' => null]);
    }

    private function validated(Request $request, bool $partial = false): array
    {
        $required = $partial ? 'sometimes' : 'required';
        return $request->validate([
            'id_sarana' => 'sometimes|string|max:100',
            'nama_fasilitas' => "$required|string|max:255",
            'jenis_fasilitas' => 'nullable|string|max:100',
            'tipe' => 'nullable|string|max:100',
            'lokasi' => "$required|string|max:500",
            'kecamatan' => 'nullable|string|max:100',
            'kapasitas' => 'nullable|integer|min:0|max:1000000',
            'kondisi' => 'nullable|string|max:100',
            'status' => 'nullable|in:Tersedia,Digunakan,Dalam Pemeliharaan,Tidak Tersedia',
            'tarif_per_jam' => 'nullable|numeric|min:0',
            'fasilitas_pendukung' => 'nullable|string|max:5000',
            'penanggung_jawab' => "$required|string|max:255",
            'kontak_pj' => 'nullable|string|max:30',
            'keterangan' => 'nullable|string|max:5000',
            'dokumentasi_url' => 'nullable|string|max:2048',
        ]);
    }
}
