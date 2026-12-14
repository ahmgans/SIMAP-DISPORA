# SIMAP DISPORA Kota Cirebon

Aplikasi monitoring dan analisis internal DISPORA Kota Cirebon. Frontend menggunakan React 19, TypeScript, Vite, dan Tailwind CSS; backend REST API menggunakan Laravel 12 dan Sanctum.

## Menjalankan frontend

Persyaratan: Node.js 20 atau lebih baru.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Frontend tersedia di `http://localhost:3000`. Jalankan `npm run check` untuk pemeriksaan tipe, build produksi, dan pemeriksaan kebocoran data privat.

## Menjalankan backend

Persyaratan: PHP 8.2+, Composer 2, dan MySQL/MariaDB.

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
powershell -ExecutionPolicy Bypass -File .\setup-database.ps1
powershell -ExecutionPolicy Bypass -File .\start-server.ps1
```

Di Windows yang masih memiliki PHP 7.4 dari XAMPP pada `PATH`, jalankan backend dengan `powershell -ExecutionPolicy Bypass -File .\start-server.ps1` dari folder `backend`. Skrip memilih instalasi PHP 8.2+ secara otomatis.

Sesuaikan kredensial MySQL `DB_*` di `backend/.env` sebelum setup. Di Windows, `setup_database.bat` pada folder utama akan memilih PHP 8.2+ secara otomatis. API tersedia di `http://localhost:8000/api`; endpoint pemeriksaan publik berada di `GET /api/health`.

Setelah login, seluruh modul aplikasi dimuat dari tabel `app_module_records`; setiap record memiliki identitas dan posisi sendiri. Tabel `app_data_states` menyimpan versi transaksi untuk mencegah perubahan saling menimpa. Penyimpanan browser tetap dipakai sebagai cache saat koneksi terputus. Dokumentasi endpoint dan akun seed tersedia di [backend/README.md](backend/README.md).

Untuk deployment Apache/cPanel, konfigurasi HTTPS, akun MySQL khusus, serta checklist produksi, ikuti [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md). Jangan unggah `.env`, source map, atau folder pengembangan ke document root publik.
