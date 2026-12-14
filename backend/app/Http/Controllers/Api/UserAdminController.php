<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class UserAdminController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->successResponse(
            User::query()->orderBy('name')->get($this->publicColumns()),
            'Daftar akun berhasil dimuat.'
        );
    }

    public function show(User $user): JsonResponse
    {
        return $this->successResponse($user->only($this->publicColumns()), 'Detail akun berhasil dimuat.');
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate($this->rules());
        $validated['must_change_password'] = false;
        $user = User::create($validated);

        return $this->successResponse(
            $user->only($this->publicColumns()),
            'Akun berhasil dibuat.',
            201
        );
    }

    public function update(Request $request, User $user): JsonResponse
    {
        $validated = $request->validate($this->rules($user));

        if (($validated['role'] ?? $user->role) !== 'admin' && $user->role === 'admin') {
            if ($request->user()->is($user)) {
                return $this->errorResponse('Administrator tidak dapat menurunkan role akun sendiri.', 422);
            }
            if (User::where('role', 'admin')->count() <= 1) {
                return $this->errorResponse('Sistem harus memiliki minimal satu administrator.', 422);
            }
        }

        if (!empty($validated['password'])) {
            $validated['must_change_password'] = false;
            $user->tokens()->delete();
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return $this->successResponse(
            $user->fresh()->only($this->publicColumns()),
            'Akun berhasil diperbarui.'
        );
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($request->user()->is($user)) {
            return $this->errorResponse('Administrator tidak dapat menghapus akun sendiri.', 422);
        }
        if ($user->role === 'admin' && User::where('role', 'admin')->count() <= 1) {
            return $this->errorResponse('Sistem harus memiliki minimal satu administrator.', 422);
        }

        DB::transaction(function () use ($user): void {
            $user->tokens()->delete();
            $user->delete();
        });

        return $this->successResponse(null, 'Akun berhasil dihapus.');
    }

    private function rules(?User $user = null): array
    {
        $passwordRules = [
            Password::min(12)->mixedCase()->letters()->numbers()->symbols(),
            'confirmed',
        ];

        return [
            'name' => ['required', 'string', 'max:255'],
            'username' => [
                'required', 'string', 'max:80', 'alpha_dash',
                Rule::unique('users', 'username')->ignore($user?->id),
            ],
            'email' => [
                'required', 'email:rfc', 'max:255',
                Rule::unique('users', 'email')->ignore($user?->id),
            ],
            'nip' => ['nullable', 'string', 'max:30'],
            'jabatan' => ['nullable', 'string', 'max:255'],
            'role' => ['required', Rule::in(['admin', 'pimpinan'])],
            'password' => $user
                ? array_merge(['nullable'], $passwordRules)
                : array_merge(['required'], $passwordRules),
        ];
    }

    private function publicColumns(): array
    {
        return ['id', 'name', 'username', 'email', 'nip', 'jabatan', 'role', 'must_change_password', 'created_at', 'updated_at'];
    }
}
