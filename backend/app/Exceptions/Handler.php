<?php

namespace App\Exceptions;

use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * A list of the exception types that are not reported.
     *
     * @var array<int, class-string<Throwable>>
     */
    protected $dontReport = [
        //
    ];

    /**
     * A list of the inputs that are never flashed for validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     *
     * @return void
     */
    public function register()
    {
        $this->reportable(function (Throwable $e) {
            //
        });
    }

    /**
     * Render an exception into an HTTP response.
     *
     * @param  Request  $request
     * @param  Throwable  $exception
     * @return JsonResponse
     */
    public function render($request, Throwable $exception)
    {
        if ($request->is('api/*')) {
            return $this->renderJsonResponse($request, $exception);
        }

        return parent::render($request, $exception);
    }

    /**
     * Render JSON response untuk API errors.
     *
     * @param  Request  $request
     * @param  Throwable  $exception
     * @return JsonResponse
     */
    protected function renderJsonResponse($request, Throwable $exception)
    {
        $errors = null;

        if ($exception instanceof ValidationException) {
            $status = 422;
            $message = 'Validasi gagal. Periksa kembali data yang dikirim.';
            $errors = $exception->errors();
        } elseif ($exception instanceof AuthenticationException) {
            $status = 401;
            $message = 'Sesi tidak valid atau telah berakhir. Silakan login kembali.';
        } elseif ($exception instanceof ModelNotFoundException) {
            $status = 404;
            $message = 'Data yang diminta tidak ditemukan.';
        } elseif ($exception instanceof HttpExceptionInterface) {
            $status = $exception->getStatusCode();
            $message = $status === 404 ? 'Endpoint atau data tidak ditemukan.' : ($exception->getMessage() ?: 'Permintaan tidak dapat diproses.');
        } else {
            $status = 500;
            $message = config('app.debug')
                ? ($exception->getMessage() ?: 'Internal Server Error')
                : 'Terjadi kesalahan pada server.';
        }

        return response()->json([
            'status' => 'error',
            'message' => $message,
            'errors' => $errors,
            'data' => null,
        ], $status);
    }
}
