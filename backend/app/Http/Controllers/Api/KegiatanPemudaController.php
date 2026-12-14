<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreKegiatanRequest;
use App\Http\Requests\UpdateKegiatanRequest;
use App\Models\KegiatanPemuda;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class KegiatanPemudaController extends Controller
{
    use ApiResponse;

    /**
     * Menampilkan daftar kegiatan dengan filter dan pagination
     * GET /api/kegiatan
     */
    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'kecamatan_id' => 'nullable|integer|exists:kecamatans,id',
            'bidang_kegiatan' => 'nullable|in:Kewirausahaan,Seni Budaya,Teknologi & Inovasi,Kepemimpinan & Organisasi,Olahraga & Prestasi',
            'status' => 'nullable|in:terjadwal,berjalan,selesai,dibatalkan',
            'tahun' => 'nullable|integer|min:2000|max:2100',
            'search' => 'nullable|string|max:100',
            'per_page' => 'nullable|integer|min:1|max:100',
            'page' => 'nullable|integer|min:1',
        ]);

        $query = KegiatanPemuda::with('kecamatan:id,nama_kecamatan,kode_wilayah');

        if (isset($filters['kecamatan_id'])) {
            $query->where('kecamatan_id', $filters['kecamatan_id']);
        }

        if ($request->filled('bidang_kegiatan')) {
            $query->where('bidang_kegiatan', $request->bidang_kegiatan);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('tahun')) {
            $query->whereYear('tanggal_mulai', $request->tahun);
        }

        if ($request->filled('search')) {
            $keyword = $request->search;
            $query->where(function ($q) use ($keyword) {
                $q->where('nama_kegiatan', 'like', "%{$keyword}%")
                  ->orWhere('lokasi', 'like', "%{$keyword}%")
                  ->orWhere('penanggung_jawab', 'like', "%{$keyword}%");
            });
        }

        $perPage = (int) ($filters['per_page'] ?? 15);
        $data = $query->orderBy('tanggal_mulai', 'desc')->paginate($perPage);

        return $this->successResponse($data, 'Daftar data kegiatan kepemudaan berhasil dimuat.');
    }

    /**
     * Menyimpan kegiatan baru (Khusus Role Admin)
     * POST /api/kegiatan
     */
    public function store(StoreKegiatanRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $validated['created_by'] = $request->user()->id;

        $kegiatan = KegiatanPemuda::create($validated);
        $kegiatan->load('kecamatan:id,nama_kecamatan');

        return $this->successResponse($kegiatan, 'Data kegiatan kepemudaan berhasil ditambahkan.', 201);
    }

    /**
     * Menampilkan detail 1 kegiatan
     * GET /api/kegiatan/{kegiatanPemuda}
     */
    public function show(KegiatanPemuda $kegiatanPemuda): JsonResponse
    {
        $kegiatanPemuda->load(['kecamatan', 'pembuat:id,name,username,jabatan']);
        return $this->successResponse($kegiatanPemuda, 'Detail data kegiatan berhasil dimuat.');
    }

    /**
     * Memperbarui data kegiatan (Khusus Role Admin)
     * PUT /api/kegiatan/{kegiatanPemuda}
     */
    public function update(UpdateKegiatanRequest $request, KegiatanPemuda $kegiatanPemuda): JsonResponse
    {
        $validated = $request->validated();

        $kegiatanPemuda->update($validated);
        $kegiatanPemuda->load('kecamatan:id,nama_kecamatan');

        return $this->successResponse($kegiatanPemuda, 'Data kegiatan kepemudaan berhasil diperbarui.');
    }

    /**
     * Menghapus data kegiatan (Khusus Role Admin)
     * DELETE /api/kegiatan/{kegiatanPemuda}
     */
    public function destroy(KegiatanPemuda $kegiatanPemuda): JsonResponse
    {
        $kegiatanPemuda->delete();
        return $this->successResponse(null, 'Data kegiatan berhasil dihapus.');
    }
}
