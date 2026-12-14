export const SQL_DATABASE_SCHEMA = `
-- =========================================================================
-- SISTEM INFORMASI MONITORING DAN ANALISIS PERKEMBANGAN KEPEMUDAAN & KEOLAHRAGAAN
-- DINAS PEMUDA DAN OLAHRAGA (DISPORA) KOTA CIREBON
-- Engine: MySQL 8.0+ / MariaDB 10.5+
-- Charset: utf8mb4 COLLATE utf8mb4_unicode_ci
-- =========================================================================

CREATE DATABASE IF NOT EXISTS db_dispora_cirebon_monev;
USE db_dispora_cirebon_monev;

-- 1. TABEL ADMIN / PENGGUNA
CREATE TABLE tbl_admin (
    id_admin VARCHAR(20) PRIMARY KEY,
    nama VARCHAR(150) NOT NULL,
    username VARCHAR(60) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'pimpinan') NOT NULL DEFAULT 'admin',
    nip VARCHAR(40) NULL,
    jabatan VARCHAR(150) NOT NULL,
    avatar_url VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. TABEL BIDANG KEGIATAN
CREATE TABLE tbl_bidang (
    id_bidang VARCHAR(20) PRIMARY KEY,
    nama_bidang VARCHAR(100) NOT NULL,
    deskripsi TEXT NULL
) ENGINE=InnoDB;

-- 3. TABEL KATEGORI KEGIATAN
CREATE TABLE tbl_kategori_kegiatan (
    id_kategori VARCHAR(20) PRIMARY KEY,
    id_bidang VARCHAR(20) NOT NULL,
    nama_kategori VARCHAR(150) NOT NULL,
    deskripsi TEXT NULL,
    CONSTRAINT fk_kategori_bidang FOREIGN KEY (id_bidang) 
        REFERENCES tbl_bidang(id_bidang) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 4. TABEL CABANG OLAHRAGA (CABOR)
CREATE TABLE tbl_cabang_olahraga (
    id_cabor VARCHAR(20) PRIMARY KEY,
    nama_cabor VARCHAR(100) NOT NULL,
    kategori_olahraga ENUM('Permainan', 'Bela Diri', 'Terukur', 'Akurasi', 'Lainnya') NOT NULL DEFAULT 'Permainan',
    induk_organisasi VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- 5. TABEL LOKASI / WILAYAH
CREATE TABLE tbl_lokasi (
    id_lokasi VARCHAR(20) PRIMARY KEY,
    nama_lokasi VARCHAR(150) NOT NULL,
    alamat TEXT NOT NULL,
    kecamatan ENUM('Kejaksan', 'Kesambi', 'Lemahwungkuk', 'Harjamukti', 'Pekalipan') NOT NULL,
    latitude DECIMAL(10, 8) NULL,
    longitude DECIMAL(11, 8) NULL
) ENGINE=InnoDB;

-- 6. TABEL KEGIATAN (TERMASUK REVISI STRUKTUR MODUL INPUT SIMAP DISPORA)
CREATE TABLE tbl_kegiatan (
    id_kegiatan VARCHAR(20) PRIMARY KEY,
    nama_kegiatan VARCHAR(255) NOT NULL,
    bidang_utama ENUM('Kepemudaan', 'Keolahragaan') NOT NULL,
    bidang_induk ENUM('Sekretariat', 'Bidang Kepemudaan', 'Bidang Keolahragaan', 'Unit Pelaksana') NOT NULL DEFAULT 'Bidang Kepemudaan',
    klasifikasi_pilar VARCHAR(150) NULL,
    kategori_bentuk_kegiatan VARCHAR(150) NULL,
    kategori VARCHAR(150) NOT NULL,
    id_cabor VARCHAR(20) NULL,
    tanggal_mulai DATE NOT NULL,
    tanggal_selesai DATE NOT NULL,
    jenis_lokasi ENUM('Dalam Kota', 'Luar Kota') NOT NULL DEFAULT 'Dalam Kota',
    lokasi VARCHAR(200) NOT NULL,
    lokasi_spesifik VARCHAR(255) NULL,
    kecamatan ENUM('Kejaksan', 'Kesambi', 'Lemahwungkuk', 'Harjamukti', 'Pekalipan') NOT NULL,
    jumlah_peserta INT UNSIGNED NOT NULL DEFAULT 0,
    jumlah_peserta_pemuda INT UNSIGNED NOT NULL DEFAULT 0,
    usia_responden INT UNSIGNED NOT NULL DEFAULT 0,
    status_kegiatan ENUM('Terlaksana', 'Sedang Berjalan', 'Direncanakan', 'Dibatalkan') NOT NULL DEFAULT 'Direncanakan',
    hasil_kegiatan TEXT NULL,
    anggaran_sumber VARCHAR(150) NULL,
    keterangan TEXT NULL,
    penanggung_jawab VARCHAR(150) NOT NULL,
    id_admin VARCHAR(20) NULL,
    waktu_input DATETIME NULL,
    user_input VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_kegiatan_cabor FOREIGN KEY (id_cabor) 
        REFERENCES tbl_cabang_olahraga(id_cabor) ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_kegiatan_admin FOREIGN KEY (id_admin) 
        REFERENCES tbl_admin(id_admin) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 7. TABEL PEMUDA (DATA REGISTRASI & NON-SENSITIF)
CREATE TABLE tbl_pemuda (
    id_pemuda VARCHAR(20) PRIMARY KEY,
    kode_registrasi VARCHAR(50) NOT NULL UNIQUE,
    nama_inisial VARCHAR(100) NOT NULL,
    kecamatan ENUM('Kejaksan', 'Kesambi', 'Lemahwungkuk', 'Harjamukti', 'Pekalipan') NOT NULL,
    kelurahan VARCHAR(100) NOT NULL,
    kelompok_usia ENUM('16-18 Tahun', '19-24 Tahun', '25-30 Tahun') NOT NULL,
    jenis_kelamin ENUM('L', 'P') NOT NULL,
    status_aktif ENUM('Aktif', 'Non-Aktif', 'Cukup Aktif') NOT NULL DEFAULT 'Aktif',
    bidang_minat VARCHAR(100) NOT NULL,
    organisasi_komunitas VARCHAR(150) NULL,
    status_prestasi ENUM('Pernah Berprestasi', 'Belum') NOT NULL DEFAULT 'Belum',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 8. TABEL PRESTASI PEMUDA & OLAHRAGA
CREATE TABLE tbl_prestasi (
    id_prestasi VARCHAR(20) PRIMARY KEY,
    id_pemuda VARCHAR(20) NULL,
    nama_atlet_pemuda VARCHAR(150) NOT NULL,
    kecamatan ENUM('Kejaksan', 'Kesambi', 'Lemahwungkuk', 'Harjamukti', 'Pekalipan') NOT NULL,
    bidang ENUM('Olahraga', 'Kepemudaan', 'Kewirausahaan', 'Seni Budaya', 'Teknologi') NOT NULL,
    nama_prestasi VARCHAR(255) NOT NULL,
    kejuaraan_event VARCHAR(255) NOT NULL,
    tingkat ENUM('Kecamatan', 'Kota', 'Provinsi', 'Nasional', 'Internasional') NOT NULL,
    peringkat VARCHAR(100) NOT NULL,
    tahun YEAR NOT NULL,
    cabor_or_kategori VARCHAR(150) NULL,
    keterangan TEXT NULL,
    CONSTRAINT fk_prestasi_pemuda FOREIGN KEY (id_pemuda) 
        REFERENCES tbl_pemuda(id_pemuda) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 9. TABEL MONEV (MONITORING & EVALUASI PER WILAYAH & PERIODE)
CREATE TABLE tbl_monev (
    id_monev VARCHAR(20) PRIMARY KEY,
    periode VARCHAR(20) NOT NULL, -- Contoh: 2025-S1, 2025-S2
    tahun YEAR NOT NULL,
    semester ENUM('Semester 1', 'Semester 2') NOT NULL,
    kecamatan ENUM('Kejaksan', 'Kesambi', 'Lemahwungkuk', 'Harjamukti', 'Pekalipan') NOT NULL,
    jumlah_pemuda_terdata INT UNSIGNED NOT NULL DEFAULT 0,
    jumlah_pemuda_aktif INT UNSIGNED NOT NULL DEFAULT 0,
    jumlah_pemuda_berprestasi INT UNSIGNED NOT NULL DEFAULT 0,
    jumlah_organisasi INT UNSIGNED NOT NULL DEFAULT 0,
    bidang_minat_dominan VARCHAR(100) NOT NULL,
    jumlah_kegiatan INT UNSIGNED NOT NULL DEFAULT 0,
    tingkat_keaktifan_pct DECIMAL(5,2) GENERATED ALWAYS AS (
        IF(jumlah_pemuda_terdata > 0, (jumlah_pemuda_aktif / jumlah_pemuda_terdata) * 100, 0)
    ) STORED,
    temuan_lapangan TEXT NOT NULL,
    rekomendasi_kebijakan TEXT NOT NULL,
    catatan TEXT NULL,
    petugas_monev VARCHAR(150) NOT NULL,
    id_admin VARCHAR(20) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_monev_admin FOREIGN KEY (id_admin) 
        REFERENCES tbl_admin(id_admin) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 10. TABEL DOKUMENTASI KEGIATAN
CREATE TABLE tbl_dokumentasi (
    id_dokumentasi VARCHAR(20) PRIMARY KEY,
    id_kegiatan VARCHAR(20) NULL,
    nama_kegiatan_ref VARCHAR(255) NOT NULL,
    tipe_file VARCHAR(50) NOT NULL,
    nama_file VARCHAR(255) NOT NULL,
    path_file VARCHAR(255) NOT NULL,
    ukuran_kb INT UNSIGNED NOT NULL,
    caption TEXT NOT NULL,
    kategori VARCHAR(100) NOT NULL,
    uploaded_by VARCHAR(60) NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_dok_kegiatan FOREIGN KEY (id_kegiatan) 
        REFERENCES tbl_kegiatan(id_kegiatan) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 11. TABEL LAPORAN STATISTIK
CREATE TABLE tbl_laporan (
    id_laporan VARCHAR(20) PRIMARY KEY,
    nomor_surat VARCHAR(100) NOT NULL,
    judul_laporan VARCHAR(255) NOT NULL,
    jenis_laporan ENUM('Monev Semesteran', 'Statistik Tahunan', 'Evaluasi Cabor', 'Rekapitulasi Wilayah') NOT NULL,
    periode VARCHAR(20) NOT NULL,
    tahun YEAR NOT NULL,
    kecamatan VARCHAR(50) NOT NULL DEFAULT 'Semua Kecamatan',
    dibuat_oleh VARCHAR(150) NOT NULL,
    tanggal_generate DATE NOT NULL,
    status ENUM('Final', 'Draft', 'Diverifikasi') NOT NULL DEFAULT 'Final'
) ENGINE=InnoDB;

-- 12. TABEL LOG AKTIVITAS (AUDIT TRAIL)
CREATE TABLE tbl_log_aktivitas (
    id_log VARCHAR(20) PRIMARY KEY,
    id_admin VARCHAR(20) NULL,
    nama_admin VARCHAR(150) NOT NULL,
    role ENUM('admin', 'pimpinan') NOT NULL,
    aktivitas ENUM('INSERT', 'UPDATE', 'DELETE', 'EXPORT', 'LOGIN', 'GENERATE_REPORT') NOT NULL,
    tabel_target VARCHAR(100) NOT NULL,
    id_target VARCHAR(50) NULL,
    deskripsi TEXT NOT NULL,
    waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(50) NOT NULL
) ENGINE=InnoDB;

-- INDEXING OPTIMIZATION
CREATE INDEX idx_monev_periode ON tbl_monev(periode, kecamatan);
CREATE INDEX idx_kegiatan_wilayah ON tbl_kegiatan(kecamatan, tanggal_mulai);
CREATE INDEX idx_pemuda_kecamatan ON tbl_pemuda(kecamatan, status_aktif);
CREATE INDEX idx_prestasi_tahun ON tbl_prestasi(tahun, tingkat);
`;
