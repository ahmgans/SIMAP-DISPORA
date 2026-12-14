<?php

namespace App\Traits;

use Illuminate\Http\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

trait ApiResponse
{
    /**
     * Response Sukses Terstandarisasi
     */
    protected function successResponse(
        $data = null,
        string $message = 'Operasi berhasil', 
        int $code = Response::HTTP_OK
    ): JsonResponse {
        return response()->json([
            'status' => 'success',
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    /**
     * Response Error Terstandarisasi
     */
    protected function errorResponse(
        string $message = 'Terjadi kesalahan pada server', 
        int $code = Response::HTTP_BAD_REQUEST, 
        $errors = null
    ): JsonResponse {
        return response()->json([
            'status' => 'error',
            'message' => $message,
            'errors' => $errors,
            'data' => null,
        ], $code);
    }
}
