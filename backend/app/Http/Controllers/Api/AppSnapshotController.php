<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Services\SnapshotKegiatanSyncService;
use App\Services\ModuleDataStore;

class AppSnapshotController extends Controller
{
    use ApiResponse;

    public function show(ModuleDataStore $store): JsonResponse
    {
        $data = $store->read();
        return $this->successResponse($data, $data ? 'Data aplikasi berhasil dimuat dari database.' : 'Database aplikasi belum memiliki data.');
    }

    public function update(Request $request, SnapshotKegiatanSyncService $syncService, ModuleDataStore $store): JsonResponse
    {
        $validated = $request->validate([
            'payload' => 'present|array',
            'schema_version' => 'required|integer|min:1|max:10',
            'expected_version' => 'required|integer|min:0',
        ]);

        $validated['payload'] = app(\App\Services\ModulePayloadValidator::class)->validate($validated['payload']);

        $result = DB::transaction(function () use ($validated, $request, $syncService, $store) {
            $result = $store->write(
                $validated['payload'], $validated['schema_version'],
                $validated['expected_version'] ?? null, $request->user()->id
            );
            if (!$result) return null;
            $syncService->sync($validated['payload'], $request->user()->id);
            return $result;
        });

        if (!$result) {
            return $this->errorResponse('Data di server telah berubah. Muat ulang halaman sebelum menyimpan kembali.', 409);
        }

        return $this->successResponse([
            'version' => $result['version'],
            'updated_at' => $result['updated_at'],
        ], 'Seluruh perubahan aplikasi berhasil disimpan ke database.');
    }
}
