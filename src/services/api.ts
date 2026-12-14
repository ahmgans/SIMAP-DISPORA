import type { TariffSnapshot } from '../types';
/**
 * SIMAP DISPORA Kota Cirebon
 * API Service Client untuk berkomunikasi dengan backend Laravel REST API.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || 'http://127.0.0.1:8000/api';

export interface ApiResponse<T = unknown> {
  status: 'success' | 'error';
  message: string;
  data: T;
  errors?: Record<string, string[]> | null;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly errors: Record<string, string[]> | null = null
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export interface KecamatanApi {
  id: number;
  kode_wilayah: string;
  nama_kecamatan: string;
  luas_wilayah_km2: string;
  jumlah_pemuda_terdata: number;
}

export interface PaginatedData<T> {
  current_page: number;
  data: T[];
  last_page: number;
  per_page: number;
  total: number;
}

export interface AppDataSnapshot<T = Record<string, unknown>> {
  payload: T;
  schema_version: number;
  version: number;
  updated_at: string;
}

export interface PeminjamanApi {
  tariff_snapshot?: TariffSnapshot | null;
  id: number;
  kode_pengajuan: string;
  fasilitas_id: string;
  fasilitas_nama: string;
  tarif_per_jam?: number | null;
  biaya_sewa?: number | null;
  booking_status?: 'WAITING_PAYMENT' | 'WAITING_VERIFICATION' | 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED' | null;
  payment_status?: 'UNPAID' | 'PENDING' | 'PAID' | 'VERIFIED' | 'FAILED' | 'EXPIRED' | null;
  payment_method?: string | null;
  payment_reference?: string | null;
  has_payment_proof?: boolean;
  dokumen_pendukung?: Array<{ name: string; download_index?: number }>;
  nama_peminjam: string;
  instansi?: string | null;
  nomor_telepon: string;
  tanggal_peminjaman: string;
  jam_mulai: string;
  jam_selesai: string;
  keperluan: string;
  jumlah_peserta: number;
  status: 'menunggu_verifikasi' | 'disetujui' | 'ditolak' | 'dibatalkan' | 'selesai';
  catatan_admin?: string | null;
  sumber: 'SISAPOR' | 'SIMAP';
  created_at?: string;
  waktu_keputusan?: string | null;
}

export interface PeminjamanWritePayload {
  tariff_rule_id?: string;
  tariff_version?: string;
  usage?: { sessions: Array<{date: string; start: string; end: string}>; courts?: number; ticket_people?: number; periods?: number };

  fasilitas_id: string;
  fasilitas_nama: string;
  tarif_per_jam?: number;
  biaya_sewa?: number;
  nama_peminjam: string;
  instansi?: string;
  nomor_telepon: string;
  tanggal_peminjaman: string;
  jam_mulai: string;
  jam_selesai: string;
  keperluan: string;
  jumlah_peserta: number;
  status: PeminjamanApi['status'];
  catatan_admin?: string;
}

export interface AuthLoginResponse {
  user: {
    id: number;
    name: string;
    username: string;
    email: string;
    nip?: string;
    jabatan?: string;
    role: 'admin' | 'pimpinan';
    must_change_password: boolean;
  };
  token: string;
  token_type: string;
}

export type AuthUser = AuthLoginResponse['user'];

export interface ManagedUser extends AuthUser {
  created_at: string;
  updated_at: string;
}

export interface UserWritePayload {
  name: string;
  username: string;
  email: string;
  nip?: string;
  jabatan?: string;
  role: 'admin' | 'pimpinan';
  password?: string;
  password_confirmation?: string;
}

export interface TotalKegiatanAnalytics {
  periode_bulan_ini: string;
  periode_bulan_lalu: string;
  total_bulan_ini: number;
  total_bulan_lalu: number;
  selisih: number;
  persentase_perubahan: number;
  formatted_persentase: string;
  status: 'Meningkat' | 'Menurun' | 'Stabil';
}

export interface PartisipasiKecamatanItem {
  kecamatan_id: number;
  nama_kecamatan: string;
  pemuda_terdata: number;
  total_kegiatan: number;
  total_peserta: number;
  total_peserta_pemuda: number;
  rasio_partisipasi_pct: number;
}

export interface PartisipasiKecamatanAnalytics {
  tahun_evaluasi: number;
  rekapitulasi_wilayah: PartisipasiKecamatanItem[];
}

export interface TrenBulananItem {
  bulan_angka: number;
  bulan_nama: string;
  total_kegiatan: number;
  total_peserta: number;
  total_peserta_pemuda: number;
}

export interface TrenBulananAnalytics {
  tahun: number;
  tren_bulanan: TrenBulananItem[];
}

export interface DistribusiBidangItem {
  bidang_kegiatan: string;
  total_kegiatan: number;
  total_pemuda: number;
}

export interface DistribusiBidangAnalytics {
  tahun: number;
  distribusi_bidang: DistribusiBidangItem[];
}

class ApiClient {
  private baseUrl: string;
  private readonly timeoutMs = 15_000;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('simap_auth_token');
    }
    return null;
  }

  public setToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('simap_auth_token', token);
    }
  }

  public clearToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('simap_auth_token');
    }
  }

  public hasToken(): boolean {
    return this.getToken() !== null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (options.body && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const url = `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), this.timeoutMs);
    const abortFromCaller = () => controller.abort();
    options.signal?.addEventListener('abort', abortFromCaller, { once: true });

    try {
      const res = await fetch(url, { ...options, headers, signal: controller.signal });
      const data = await res.json().catch(() => null) as Partial<ApiResponse<T>> | null;

      if (!res.ok) {
        if (res.status === 401 && !endpoint.endsWith('/login')) {
          this.clearToken();
          window.dispatchEvent(new CustomEvent('simap:unauthorized'));
        }
        throw new ApiError(
          data?.message || `Permintaan gagal (HTTP ${res.status}).`,
          res.status,
          data?.errors || null
        );
      }

      if (!data || data.status !== 'success' || !('data' in data)) {
        throw new ApiError('Format respons server tidak valid.', res.status);
      }

      return data as ApiResponse<T>;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      if (controller.signal.aborted) {
        throw new ApiError('Permintaan dibatalkan atau server tidak merespons dalam 15 detik.', 0);
      }
      throw new ApiError('Tidak dapat terhubung ke server. Periksa koneksi dan alamat API.', 0);
    } finally {
      window.clearTimeout(timeout);
      options.signal?.removeEventListener('abort', abortFromCaller);
    }
  }

  private buildQuery(params?: Record<string, unknown>): string {
    if (!params) return '';
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.set(key, String(value));
      }
    });
    const query = searchParams.toString();
    return query ? `?${query}` : '';
  }

  // --- Autentikasi (Sanctum) ---
  public async login(username: string, password: string): Promise<ApiResponse<AuthLoginResponse>> {
    const res = await this.request<AuthLoginResponse>('/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    if (res.data?.token) {
      this.setToken(res.data.token);
    }
    return res;
  }

  public async getProfile(): Promise<ApiResponse<AuthLoginResponse['user']>> {
    return this.request('/me', { method: 'GET' });
  }

  public async logout(): Promise<ApiResponse<null>> {
    try {
      const res = await this.request<null>('/logout', { method: 'POST' });
      return res;
    } finally {
      this.clearToken();
    }
  }

  public async changePassword(
    currentPassword: string,
    password: string,
    passwordConfirmation: string
  ): Promise<ApiResponse<AuthLoginResponse>> {
    const res = await this.request<AuthLoginResponse>('/change-password', {
      method: 'POST',
      body: JSON.stringify({
        current_password: currentPassword,
        password,
        password_confirmation: passwordConfirmation,
      }),
    });
    this.setToken(res.data.token);
    return res;
  }

  public async getUsers(): Promise<ApiResponse<ManagedUser[]>> {
    return this.request('/users', { method: 'GET' });
  }

  public async createUser(payload: UserWritePayload): Promise<ApiResponse<ManagedUser>> {
    return this.request('/users', { method: 'POST', body: JSON.stringify(payload) });
  }

  public async updateUser(id: number, payload: UserWritePayload): Promise<ApiResponse<ManagedUser>> {
    return this.request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  public async deleteUser(id: number): Promise<ApiResponse<null>> {
    return this.request(`/users/${id}`, { method: 'DELETE' });
  }

  public async health(): Promise<ApiResponse<{ timestamp: string }>> {
    return this.request('/health', { method: 'GET' });
  }

  public async getKecamatan(): Promise<ApiResponse<KecamatanApi[]>> {
    return this.request('/kecamatan', { method: 'GET' });
  }

  public async getAppData<T = Record<string, unknown>>(): Promise<ApiResponse<AppDataSnapshot<T> | null>> {
    return this.request('/app-data', { method: 'GET' });
  }

  public async saveAppData<T extends Record<string, unknown>>(
    payload: T,
    expectedVersion: number
  ): Promise<ApiResponse<{ version: number; updated_at: string }>> {
    return this.request('/app-data', {
      method: 'PUT',
      body: JSON.stringify({ payload, schema_version: 1, expected_version: expectedVersion }),
    });
  }

  // --- Analitik & Statistik ---
  public async getTotalKegiatan(): Promise<ApiResponse<TotalKegiatanAnalytics>> {
    return this.request<TotalKegiatanAnalytics>('/analytics/total-kegiatan', { method: 'GET' });
  }

  public async getPartisipasiPerKecamatan(tahun?: number): Promise<ApiResponse<PartisipasiKecamatanAnalytics>> {
    const query = tahun ? `?tahun=${tahun}` : '';
    return this.request<PartisipasiKecamatanAnalytics>(`/analytics/partisipasi-per-kecamatan${query}`, { method: 'GET' });
  }

  public async getTrenBulanan(tahun?: number): Promise<ApiResponse<TrenBulananAnalytics>> {
    const query = tahun ? `?tahun=${tahun}` : '';
    return this.request<TrenBulananAnalytics>(`/analytics/tren-bulanan${query}`, { method: 'GET' });
  }

  public async getDistribusiBidang(tahun?: number): Promise<ApiResponse<DistribusiBidangAnalytics>> {
    const query = tahun ? `?tahun=${tahun}` : '';
    return this.request<DistribusiBidangAnalytics>(`/analytics/distribusi-bidang${query}`, { method: 'GET' });
  }

  // --- CRUD Kegiatan Pemuda ---
  public async getKegiatan(params?: Record<string, unknown>): Promise<ApiResponse<PaginatedData<Record<string, unknown>>>> {
    const query = this.buildQuery(params);
    return this.request(`/kegiatan${query}`, { method: 'GET' });
  }

  public async createKegiatan(payload: Record<string, unknown>): Promise<ApiResponse<Record<string, unknown>>> {
    return this.request('/kegiatan', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async updateKegiatan(id: number | string, payload: Record<string, unknown>): Promise<ApiResponse<Record<string, unknown>>> {
    return this.request(`/kegiatan/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }

  public async deleteKegiatan(id: number | string): Promise<ApiResponse<null>> {
    return this.request(`/kegiatan/${id}`, { method: 'DELETE' });
  }

  // --- Peminjaman Sarana (Integrasi SISAPOR) ---
  public async getPeminjamanList(): Promise<ApiResponse<PeminjamanApi[]>> {
    return this.request('/peminjaman', { method: 'GET' });
  }

  public async createPeminjaman(payload: PeminjamanWritePayload): Promise<ApiResponse<PeminjamanApi>> {
    return this.request('/peminjaman', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async updatePeminjaman(id: string | number, payload: PeminjamanWritePayload): Promise<ApiResponse<PeminjamanApi>> {
    return this.request(`/peminjaman/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }

  public async deletePeminjaman(id: string | number): Promise<ApiResponse<null>> {
    return this.request(`/peminjaman/${id}`, { method: 'DELETE' });
  }

  public async updatePeminjamanStatus(id: string | number, status: PeminjamanApi['status'], catatan_admin: string): Promise<ApiResponse<PeminjamanApi>> {
    return this.request(`/peminjaman/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, catatan_admin }),
    });
  }

  public async verifyPeminjamanPayment(id: string | number, status: 'VERIFIED' | 'FAILED'): Promise<ApiResponse<PeminjamanApi>> {
    return this.request(`/peminjaman/${id}/payment`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // --- CRUD Sarana Prasarana (Tabel Baru) ---
  public async getSaranaList(): Promise<ApiResponse<any[]>> {
    return this.request('/sarana-prasarana', { method: 'GET' });
  }

  public async createSarana(payload: Record<string, any>): Promise<ApiResponse<any>> {
    return this.request('/sarana-prasarana', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async updateSarana(id: string | number, payload: Record<string, any>): Promise<ApiResponse<any>> {
    return this.request(`/sarana-prasarana/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }

  public async deleteSarana(id: string | number): Promise<ApiResponse<null>> {
    return this.request(`/sarana-prasarana/${id}`, { method: 'DELETE' });
  }

  // --- CRUD Kepegawaian (Tabel Baru) ---
  public async getPegawaiList(): Promise<ApiResponse<any[]>> {
    return this.request('/pegawai', { method: 'GET' });
  }

  public async createPegawai(payload: Record<string, any>): Promise<ApiResponse<any>> {
    return this.request('/pegawai', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  public async updatePegawai(id: string | number, payload: Record<string, any>): Promise<ApiResponse<any>> {
    return this.request(`/pegawai/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }

  public async deletePegawai(id: string | number): Promise<ApiResponse<null>> {
    return this.request(`/pegawai/${id}`, { method: 'DELETE' });
  }
}

export const api = new ApiClient(API_BASE_URL);
export default api;
