<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kecamatan;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;

class MasterDataController extends Controller
{
    use ApiResponse;

    public function kecamatan(): JsonResponse
    {
        $data = Kecamatan::query()
            ->select('id', 'kode_wilayah', 'nama_kecamatan', 'luas_wilayah_km2', 'jumlah_pemuda_terdata')
            ->orderBy('nama_kecamatan')
            ->get();

        return $this->successResponse($data, 'Data master kecamatan berhasil dimuat.');
    }
}
