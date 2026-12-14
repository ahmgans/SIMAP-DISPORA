# SIMAP DISPORA Kota Cirebon - Laravel REST API

Backend API berbasis Laravel 12 dengan Service Class untuk menyuplai data dan kalkulasi analitik pada frontend React.

---

## 🛠️ Persyaratan Sistem
* PHP >= 8.2
* Composer >= 2
* MySQL >= 5.7 atau MariaDB >= 10.3
* Ekstensi PHP: `pdo_mysql`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `json`, `bcmath`

---

## 🚀 Panduan Instalasi Cepat

1. **Pindah ke Direktori Backend & Install Dependensi**:
   ```bash
   cd backend
   composer install
   ```

2. **Konfigurasi Environment**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   *Gunakan `DB_CONNECTION=mysql`, lalu sesuaikan `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD` di `.env`.*

3. **Buat Database, Jalankan Migrasi & Seeder Data Awal**:
   ```bash
   php setup_database.php
   ```
   *Perintah ini akan membuat struktur tabel autentikasi, kegiatan, wilayah, serta record setiap modul aplikasi, lalu mengisi akun default dan 5 kecamatan master Cirebon.*

4. **Jalankan Server Lokal**:
   ```bash
   php artisan serve --port=8000
   ```
   Jika perintah `php -v` masih menunjukkan PHP 7.4 dari XAMPP, gunakan `powershell -ExecutionPolicy Bypass -File .\start-server.ps1` agar server memakai PHP 8.2+.
   *API siap diakses di `http://localhost:8000/api`.*

---

## 🔑 Kredensial Akun Default (Hasil Seeder)

| Role | Username | Password | Deskripsi Akses |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin_dispora` | `SIMAP@Admin2026!` | Akses penuh CRUD kegiatan, manajemen master & pengaturan sistem. |
| **Pimpinan** | `kadin_dispora` | `SIMAP@Pimpinan2026!` | Akses Read-Only untuk monitoring eksekutif, analitik, dan cetak laporan. |

Password di atas adalah nilai awal seeder. Jika `ADMIN_DEFAULT_PASSWORD` atau `PIMPINAN_DEFAULT_PASSWORD` diatur saat seeding, gunakan nilai tersebut.

---

## 📡 Daftar Endpoint REST API

### 1. Autentikasi (Sanctum)
* `POST /api/login` - Otentikasi dan penerbitan Bearer Token.
* `GET /api/health` - Pemeriksaan status API tanpa autentikasi.
* `GET /api/me` - Ambil profil pengguna login *(Requires Bearer Token)*.
* `POST /api/logout` - Revokasi Bearer Token *(Requires Bearer Token)*.

### 2. Analitik & Statistik (High Performance Single Query)
* `GET /api/analytics/total-kegiatan` - Komparasi kegiatan bulan ini vs bulan lalu & persentase tren.
* `GET /api/analytics/partisipasi-per-kecamatan?tahun=2026` - Agregasi total kegiatan & partisipasi per kecamatan (Bar Chart).
* `GET /api/analytics/tren-bulanan?tahun=2026` - Data tren partisipasi 12 bulan (Line Chart).
* `GET /api/analytics/distribusi-bidang?tahun=2026` - Sebaran partisipasi berdasarkan 5 pilar DISPORA (Donut Chart).

### 3. Manajemen Kegiatan
* `GET /api/kecamatan` - Master wilayah kecamatan *(Requires Bearer Token)*.
* `GET /api/kegiatan` - List data kegiatan berhalaman (pagination, search, filter).
* `GET /api/kegiatan/{id}` - Detail 1 kegiatan.
* `POST /api/kegiatan` - Tambah kegiatan baru *(Admin only)*.
* `PUT /api/kegiatan/{id}` - Update data kegiatan *(Admin only)*.
* `DELETE /api/kegiatan/{id}` - Hapus data kegiatan *(Admin only)*.

### 4. Sinkronisasi Seluruh Modul
* `GET /api/app-data` - Memuat record seluruh modul dari database *(Admin & Pimpinan)*.
* `PUT /api/app-data` - Menyimpan perubahan seluruh modul dengan pemeriksaan versi *(Admin only)*.

Setiap koleksi disimpan sebagai baris terpisah di `app_module_records`. `kegiatanList` juga disinkronkan ke tabel `kegiatan_pemudas` dalam transaksi yang sama agar endpoint analitik dan tampilan aplikasi memakai dataset yang konsisten.

### 5. Peminjaman Sarana
* `GET /api/public/sarana` - Daftar fasilitas tersedia untuk portal publik.
* `GET /api/public/jadwal?fasilitas_id=...&tanggal=YYYY-MM-DD` - Jadwal aktif fasilitas.
* `POST /api/public/peminjaman` - Membuat pengajuan publik.
* `GET /api/peminjaman` - Daftar peminjaman *(Admin & Pimpinan)*.
* `POST|PUT|DELETE /api/peminjaman...` - CRUD peminjaman internal *(Admin only)*.
* `PATCH /api/peminjaman/{id}/status` - Verifikasi status, termasuk `selesai` *(Admin only)*.

## Pengujian

```bash
php artisan test
```

Test suite memakai SQLite in-memory dan mencakup kesehatan API, penyimpanan modul, CRUD peminjaman dan akun, rotasi token/password, CORS, header keamanan, dokumen privat, pemeriksaan bentrok jadwal, serta pembatasan role Pimpinan.

Sebelum hosting, jalankan `php artisan simap:production-check` dan selesaikan semua item yang berstatus `GAGAL`. Panduan lengkap berada di [../DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md).
