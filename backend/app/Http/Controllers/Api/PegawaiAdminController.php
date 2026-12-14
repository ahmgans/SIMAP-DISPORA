<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pegawai;
use Illuminate\Http\Request;

class PegawaiAdminController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data' => Pegawai::all()
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        if (empty($data['id_pegawai'])) {
            $data['id_pegawai'] = 'PEG-' . strtoupper(substr(uniqid(), -5));
        }

        $pegawai = Pegawai::create($data);

        return response()->json(['status' => 'success', 'message' => 'Pegawai berhasil ditambahkan', 'data' => $pegawai], 201);
    }

    public function update(Request $request, $id)
    {
        $pegawai = Pegawai::where('id_pegawai', $id)->first();

        if (!$pegawai) {
            return response()->json(['status' => 'error', 'message' => 'Data tidak ditemukan'], 404);
        }

        $pegawai->update($this->validated($request, true));

        return response()->json(['status' => 'success', 'message' => 'Pegawai berhasil diperbarui', 'data' => $pegawai]);
    }

    public function destroy($id)
    {
        $pegawai = Pegawai::where('id_pegawai', $id)->first();

        if (!$pegawai) {
            return response()->json(['status' => 'error', 'message' => 'Data tidak ditemukan'], 404);
        }

        $pegawai->delete();

        return response()->json(['status' => 'success', 'message' => 'Pegawai berhasil dihapus', 'data' => null]);
    }

    private function validated(Request $request, bool $partial = false): array
    {
        $required = $partial ? 'sometimes' : 'required';
        return $request->validate([
            'id_pegawai' => 'sometimes|string|max:100',
            'nip' => 'nullable|string|max:50',
            'nama' => "$required|string|max:255",
            'jabatan' => "$required|string|max:255",
            'unit_kerja' => 'nullable|string|max:255',
            'bidang' => 'nullable|string|max:255',
            'sub_bidang' => 'nullable|string|max:255',
            'pangkat_golongan' => 'nullable|string|max:100',
            'status_kepegawaian' => 'nullable|string|max:100',
            'tahun_masuk' => 'nullable|integer|min:1945|max:2100',
            'tanggal_masuk' => 'nullable|date',
            'no_hp' => 'nullable|string|max:30',
            'email' => 'nullable|email|max:255',
            'keterangan' => 'nullable|string|max:5000',
        ]);
    }
}
