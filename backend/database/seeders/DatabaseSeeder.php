<?php

namespace Database\Seeders;

use App\Models\Kecamatan;
use App\Models\KegiatanPemuda;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Default (Admin & Pimpinan)
        $adminPassword = $this->seedPassword('ADMIN_DEFAULT_PASSWORD', 'SIMAP@Admin2026!');
        $pimpinanPassword = $this->seedPassword('PIMPINAN_DEFAULT_PASSWORD', 'SIMAP@Pimpinan2026!');

        $admin = User::create([
            'name' => 'Administrator DISPORA',
            'username' => 'admin_dispora',
            'email' => 'admin@dispora.cirebonkota.go.id',
            'nip' => '19850315 201001 1 002',
            'jabatan' => 'Pranata Komputer Ahli Muda',
            'role' => 'admin',
            'password' => Hash::make($adminPassword),
            'must_change_password' => false,
        ]);

        $pimpinan = User::create([
            'name' => 'Dr. H. Irawan Wahyono, M.Pd',
            'username' => 'kadin_dispora',
            'email' => 'kadin@dispora.cirebonkota.go.id',
            'nip' => '19750812 199903 1 004',
            'jabatan' => 'Kepala Dinas Pemuda dan Olahraga Kota Cirebon',
            'role' => 'pimpinan',
            'password' => Hash::make($pimpinanPassword),
            'must_change_password' => false,
        ]);

        // 2. Data Master 5 Kecamatan Kota Cirebon
        $dataKecamatan = [
            ['kode_wilayah' => '32.74.01', 'nama_kecamatan' => 'Kejaksan', 'luas_wilayah_km2' => 3.61, 'jumlah_pemuda_terdata' => 14200],
            ['kode_wilayah' => '32.74.02', 'nama_kecamatan' => 'Kesambi', 'luas_wilayah_km2' => 8.08, 'jumlah_pemuda_terdata' => 21500],
            ['kode_wilayah' => '32.74.03', 'nama_kecamatan' => 'Lemahwungkuk', 'luas_wilayah_km2' => 6.51, 'jumlah_pemuda_terdata' => 16800],
            ['kode_wilayah' => '32.74.04', 'nama_kecamatan' => 'Harjamukti', 'luas_wilayah_km2' => 17.62, 'jumlah_pemuda_terdata' => 31400],
            ['kode_wilayah' => '32.74.05', 'nama_kecamatan' => 'Pekalipan', 'luas_wilayah_km2' => 1.56, 'jumlah_pemuda_terdata' => 9800],
        ];

        $kecamatanModels = [];
        foreach ($dataKecamatan as $item) {
            $kecamatanModels[$item['nama_kecamatan']] = Kecamatan::create($item);
        }

        // 3. Dataset Kegiatan Realistis (Periode Tahun Ini & Tahun Lalu)
        $now = Carbon::now();

        $kegiatanSamples = [
            [
                'nama' => 'Pelatihan Wirausaha Muda & Inkubasi Bisnis Digital',
                'bidang' => 'Kewirausahaan',
                'kec' => 'Kesambi',
                'lokasi' => 'Creative Hub Gedung Pemuda Cirebon',
                'hari_lalu' => 5,
                'peserta_total' => 150,
                'peserta_pemuda' => 140,
                'pj' => 'Drs. Hendra Sutisna'
            ],
            [
                'nama' => 'Festival Tari Tradisional Sintren & Topeng Cirebon Pemuda',
                'bidang' => 'Seni Budaya',
                'kec' => 'Lemahwungkuk',
                'lokasi' => 'Panggung Budaya Kasepuhan',
                'hari_lalu' => 12,
                'peserta_total' => 320,
                'peserta_pemuda' => 280,
                'pj' => 'Novianti, S.Sn'
            ],
            [
                'nama' => 'Kejuaraan Futsal Antar Karang Taruna Piala Walikota',
                'bidang' => 'Olahraga & Prestasi',
                'kec' => 'Harjamukti',
                'lokasi' => 'Sport Hall Kompleks Bima',
                'hari_lalu' => 18,
                'peserta_total' => 450,
                'peserta_pemuda' => 420,
                'pj' => 'Bambang Irianto, S.Pd'
            ],
            [
                'nama' => 'Hackathon & Bootcamp Pemuda Inovasi Cirebon Smart City',
                'bidang' => 'Teknologi & Inovasi',
                'kec' => 'Kejaksan',
                'lokasi' => 'Auditorium Smart City Balai Kota',
                'hari_lalu' => 35, // Bulan Lalu
                'peserta_total' => 120,
                'peserta_pemuda' => 115,
                'pj' => 'Ahmad Fauzi, M.T'
            ],
            [
                'nama' => 'Bazar Kuliner UMKM Pemuda Pesisir & Ekonomi Kreatif',
                'bidang' => 'Kewirausahaan',
                'kec' => 'Pekalipan',
                'lokasi' => 'Kawasan Niaga Jagasatru',
                'hari_lalu' => 42, // Bulan Lalu
                'peserta_total' => 210,
                'peserta_pemuda' => 190,
                'pj' => 'Siti Rohimah, S.E'
            ],
            [
                'nama' => 'Kemah Bakti Pemuda & Dialog Kepemimpinan Kebangsaan',
                'bidang' => 'Kepemimpinan & Organisasi',
                'kec' => 'Harjamukti',
                'lokasi' => 'Bumi Perkemahan Cibolerang',
                'hari_lalu' => 50, // Bulan Lalu
                'peserta_total' => 260,
                'peserta_pemuda' => 250,
                'pj' => 'Rahmat Hidayat, M.Si'
            ],
            [
                'nama' => 'Turnamen Bola Voli Pelajar Tingkat Kota Cirebon',
                'bidang' => 'Olahraga & Prestasi',
                'kec' => 'Kejaksan',
                'lokasi' => 'GOR Lapangan Kebon Pelok',
                'hari_lalu' => 70,
                'peserta_total' => 300,
                'peserta_pemuda' => 290,
                'pj' => 'Bambang Irianto, S.Pd'
            ],
            [
                'nama' => 'Lokakarya Content Creator & Literasi Media Digital Pemuda',
                'bidang' => 'Teknologi & Inovasi',
                'kec' => 'Kesambi',
                'lokasi' => 'Aula Gedung Diskominfo',
                'hari_lalu' => 95,
                'peserta_total' => 180,
                'peserta_pemuda' => 175,
                'pj' => 'Drs. Hendra Sutisna'
            ],
        ];

        foreach ($kegiatanSamples as $k) {
            $tgl = $now->copy()->subDays($k['hari_lalu']);
            KegiatanPemuda::create([
                'kecamatan_id' => $kecamatanModels[$k['kec']]->id,
                'nama_kegiatan' => $k['nama'],
                'bidang_kegiatan' => $k['bidang'],
                'lokasi' => $k['lokasi'],
                'tanggal_mulai' => $tgl->toDateString(),
                'tanggal_selesai' => $tgl->copy()->addDays(2)->toDateString(),
                'jumlah_peserta_total' => $k['peserta_total'],
                'jumlah_peserta_pemuda' => $k['peserta_pemuda'],
                'status' => 'selesai',
                'penanggung_jawab' => $k['pj'],
                'deskripsi' => 'Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',
                'created_by' => $admin->id,
            ]);
        }

        $this->call([
            DemoSnapshotSeeder::class,
            MigrateSaranaJsonToSqlSeeder::class,
        ]);
    }

    private function seedPassword(string $key, string $localFallback): string
    {
        $password = (string) env($key, app()->environment('production') ? '' : $localFallback);

        $isStrong = strlen($password) >= 12
            && preg_match('/[a-z]/', $password)
            && preg_match('/[A-Z]/', $password)
            && preg_match('/\d/', $password)
            && preg_match('/[^a-zA-Z0-9]/', $password)
            && !str_starts_with(strtoupper($password), 'GANTI_DENGAN');

        if (app()->environment('production') && !$isStrong) {
            throw new \RuntimeException("{$key} wajib diisi password acak minimal 12 karakter dengan huruf besar, huruf kecil, angka, dan simbol.");
        }

        return $password;
    }
}
