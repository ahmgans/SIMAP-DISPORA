<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\KegiatanPemudaController;
use App\Http\Controllers\Api\MasterDataController;
use App\Http\Controllers\Api\AppSnapshotController;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\PeminjamanPublicController;
use App\Http\Controllers\Api\PeminjamanAdminController;
use App\Http\Controllers\Api\SaranaAdminController;
use App\Http\Controllers\Api\PegawaiAdminController;
use App\Http\Controllers\Api\UserAdminController;
use App\Http\Controllers\Api\HealthController;

/*
|--------------------------------------------------------------------------
| Public Routes (Autentikasi Pengguna & Portal Publik)
|--------------------------------------------------------------------------
*/
Route::get('/health', HealthController::class);
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:login');

// Endpoint Portal Publik SISAPOR
Route::get('/public/tariffs', [PeminjamanPublicController::class, 'catalog']);
Route::get('/public/sarana', [PeminjamanPublicController::class, 'getSarana']);
Route::get('/public/jadwal', [PeminjamanPublicController::class, 'schedule']);
Route::post('/public/peminjaman', [PeminjamanPublicController::class, 'store'])->middleware('throttle:public-write');
Route::get('/public/peminjaman/{kode_pengajuan}', [PeminjamanPublicController::class, 'show']);
Route::post('/public/peminjaman/{kode_pengajuan}/payment', [PeminjamanPublicController::class, 'pay'])->middleware('throttle:public-write');
Route::post('/public/peminjaman/{kode_pengajuan}/payment-status', [PeminjamanPublicController::class, 'paymentStatus'])->middleware('throttle:public-write');
Route::post('/payments/midtrans/notification', [PeminjamanPublicController::class, 'paymentNotification'])->middleware('throttle:payment-webhook');

/*
|--------------------------------------------------------------------------
| Protected Routes (Sanctum Authenticated)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    
    // Auth Profile & Logout
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/change-password', [AuthController::class, 'changePassword'])->middleware('throttle:login');
    Route::get('/kecamatan', [MasterDataController::class, 'kecamatan']);
    Route::get('/app-data', [AppSnapshotController::class, 'show']);

    // Endpoint Admin Peminjaman Sarana
    Route::get('/peminjaman', [PeminjamanAdminController::class, 'index']);
    Route::get('/peminjaman/{id}', [PeminjamanAdminController::class, 'show']);
    Route::middleware('role:admin')->group(function () {
        Route::get('/peminjaman/{id}/payment-proof', [PeminjamanAdminController::class, 'paymentProof']);
        Route::post('/peminjaman', [PeminjamanAdminController::class, 'store']);
        Route::put('/peminjaman/{id}', [PeminjamanAdminController::class, 'update']);
        Route::delete('/peminjaman/{id}', [PeminjamanAdminController::class, 'destroy']);
        Route::patch('/peminjaman/{id}/status', [PeminjamanAdminController::class, 'updateStatus']);
        Route::patch('/peminjaman/{id}/payment', [PeminjamanAdminController::class, 'verifyPayment']);
    });

    // Fasilitas dan pegawai dapat dibaca admin/pimpinan, tetapi hanya admin
    // yang boleh mengubah data. Daftarkan route secara eksplisit agar route
    // show yang tidak diimplementasikan tidak menghasilkan HTTP 500.
    Route::get('/sarana-prasarana', [SaranaAdminController::class, 'index']);
    Route::get('/pegawai', [PegawaiAdminController::class, 'index']);
    Route::middleware('role:admin')->group(function () {
        Route::get('/users', [UserAdminController::class, 'index']);
        Route::get('/users/{user}', [UserAdminController::class, 'show']);
        Route::post('/users', [UserAdminController::class, 'store']);
        Route::put('/users/{user}', [UserAdminController::class, 'update']);
        Route::delete('/users/{user}', [UserAdminController::class, 'destroy']);
        Route::post('/sarana-prasarana', [SaranaAdminController::class, 'store']);
        Route::put('/sarana-prasarana/{id}', [SaranaAdminController::class, 'update']);
        Route::delete('/sarana-prasarana/{id}', [SaranaAdminController::class, 'destroy']);
        Route::post('/pegawai', [PegawaiAdminController::class, 'store']);
        Route::put('/pegawai/{id}', [PegawaiAdminController::class, 'update']);
        Route::delete('/pegawai/{id}', [PegawaiAdminController::class, 'destroy']);
        Route::get('/peminjaman/{id}/document/{document}', [PeminjamanAdminController::class, 'document']);
    });

    // 1. Endpoint Analitik & Statistik (Bisa diakses oleh Admin & Pimpinan)
    Route::prefix('analytics')->group(function () {
        Route::get('/total-kegiatan', [AnalyticsController::class, 'totalKegiatan']);
        Route::get('/partisipasi-per-kecamatan', [AnalyticsController::class, 'partisipasiPerKecamatan']);
        Route::get('/tren-bulanan', [AnalyticsController::class, 'trenBulanan']);
        Route::get('/distribusi-bidang', [AnalyticsController::class, 'distribusiBidang']);
    });

    // 2. Read-Only Kegiatan (Bisa diakses oleh Admin & Pimpinan)
    Route::get('/kegiatan', [KegiatanPemudaController::class, 'index']);
    Route::get('/kegiatan/{kegiatanPemuda}', [KegiatanPemudaController::class, 'show']);

    // 3. Mutasi Data / Write-Operations (HANYA BISA DIAKSES ROLE 'admin')
    Route::middleware('role:admin')->group(function () {
        Route::post('/kegiatan', [KegiatanPemudaController::class, 'store']);
        Route::put('/kegiatan/{kegiatanPemuda}', [KegiatanPemudaController::class, 'update']);
        Route::delete('/kegiatan/{kegiatanPemuda}', [KegiatanPemudaController::class, 'destroy']);
        Route::put('/app-data', [AppSnapshotController::class, 'update']);
    });
});
