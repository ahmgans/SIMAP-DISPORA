<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AnalyticsService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AnalyticsController extends Controller
{
    use ApiResponse;

    protected AnalyticsService $analyticsService;

    public function __construct(AnalyticsService $analyticsService)
    {
        $this->analyticsService = $analyticsService;
    }

    /**
     * Menghitung total kegiatan bulan ini vs bulan lalu
     * GET /api/analytics/total-kegiatan
     */
    public function totalKegiatan(): JsonResponse
    {
        $data = $this->analyticsService->getTotalKegiatanComparison();
        return $this->successResponse($data, 'Statistik perbandingan total kegiatan berhasil dimuat.');
    }

    /**
     * Agregasi partisipasi peserta per kecamatan
     * GET /api/analytics/partisipasi-per-kecamatan?tahun=2026
     */
    public function partisipasiPerKecamatan(Request $request): JsonResponse
    {
        $validated = $request->validate(['tahun' => 'nullable|integer|min:2000|max:2100']);
        $year = isset($validated['tahun']) ? (int) $validated['tahun'] : null;
        $data = $this->analyticsService->getPartisipasiPerKecamatan($year);
        return $this->successResponse($data, 'Data partisipasi per kecamatan berhasil dimuat.');
    }

    /**
     * Tren bulanan partisipasi Januari - Desember
     * GET /api/analytics/tren-bulanan?tahun=2026
     */
    public function trenBulanan(Request $request): JsonResponse
    {
        $validated = $request->validate(['tahun' => 'nullable|integer|min:2000|max:2100']);
        $year = isset($validated['tahun']) ? (int) $validated['tahun'] : null;
        $data = $this->analyticsService->getTrenBulanan($year);
        return $this->successResponse($data, 'Data tren bulanan berhasil dimuat.');
    }

    /**
     * Distribusi bidang kegiatan kepemudaan & olahraga
     * GET /api/analytics/distribusi-bidang?tahun=2026
     */
    public function distribusiBidang(Request $request): JsonResponse
    {
        $validated = $request->validate(['tahun' => 'nullable|integer|min:2000|max:2100']);
        $year = isset($validated['tahun']) ? (int) $validated['tahun'] : null;
        $data = $this->analyticsService->getDistribusiBidang($year);
        return $this->successResponse($data, 'Data distribusi bidang berhasil dimuat.');
    }
}
