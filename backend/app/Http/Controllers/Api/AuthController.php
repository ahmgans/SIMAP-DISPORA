<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    use ApiResponse;

    /**
     * Endpoint Login untuk SPA (React / Vue)
     * POST /api/login
     */
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'username' => 'required|string|max:255',
            'password' => 'required|string|max:255',
        ]);

        $user = User::where('username', $credentials['username'])
                    ->orWhere('email', $credentials['username'])
                    ->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            return $this->errorResponse('Kredensial login tidak valid. Silakan periksa username dan password.', 401);
        }

        // Hapus token aktif lama dan terbitkan token baru dengan capability sesuai role
        $user->tokens()->delete();
        $token = $this->issueToken($user);

        return $this->successResponse([
            'user' => $this->userPayload($user),
            'token' => $token,
            'token_type' => 'Bearer',
        ], 'Login berhasil. Selamat datang di SIMAP DISPORA Kota Cirebon.');
    }

    /**
     * Mengambil profil pengguna yang sedang login
     * GET /api/me
     */
    public function me(Request $request): JsonResponse
    {
        return $this->successResponse($this->userPayload($request->user()), 'Data profil pengguna berhasil dimuat.');
    }

    /**
     * Mengganti password pengguna aktif dan merotasi semua token akses.
     * POST /api/change-password
     */
    public function changePassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'current_password' => ['required', 'string', 'max:255'],
            'password' => [
                'required',
                'confirmed',
                'different:current_password',
                Password::min(12)->mixedCase()->letters()->numbers()->symbols(),
            ],
        ]);

        $user = $request->user();
        if (!Hash::check($validated['current_password'], $user->password)) {
            return $this->errorResponse('Password saat ini tidak sesuai.', 422, [
                'current_password' => ['Password saat ini tidak sesuai.'],
            ]);
        }

        $user->forceFill([
            'password' => $validated['password'],
            'must_change_password' => false,
        ])->save();

        $user->tokens()->delete();

        return $this->successResponse([
            'user' => $this->userPayload($user->fresh()),
            'token' => $this->issueToken($user),
            'token_type' => 'Bearer',
        ], 'Password berhasil diperbarui dan seluruh sesi lama telah dicabut.');
    }

    /**
     * Logout dan revokasi token Sanctum
     * POST /api/logout
     */
    public function logout(Request $request): JsonResponse
    {
        $token = $request->user()->currentAccessToken();
        if ($token) {
            $token->delete();
        }
        return $this->successResponse(null, 'Sesi berhasil diakhiri. Logout sukses.');
    }

    private function issueToken(User $user): string
    {
        $minutes = (int) config('sanctum.expiration', 480);
        $expiresAt = $minutes > 0 ? now()->addMinutes($minutes) : null;

        return $user->createToken('simap-auth-token', [$user->role], $expiresAt)->plainTextToken;
    }

    private function userPayload(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'username' => $user->username,
            'email' => $user->email,
            'nip' => $user->nip,
            'jabatan' => $user->jabatan,
            'role' => $user->role,
            'must_change_password' => (bool) $user->must_change_password,
        ];
    }
}
