-- MariaDB dump 10.19  Distrib 10.4.27-MariaDB, for Win64 (AMD64)
--
-- Host: 127.0.0.1    Database: db_dispora_cirebon_monev
-- ------------------------------------------------------
-- Server version	10.4.27-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `app_data_states`
--

DROP TABLE IF EXISTS `app_data_states`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `app_data_states` (
  `key` varchar(255) NOT NULL,
  `schema_version` int(10) unsigned NOT NULL DEFAULT 1,
  `version` bigint(20) unsigned NOT NULL DEFAULT 0,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`key`),
  KEY `app_data_states_updated_by_foreign` (`updated_by`),
  CONSTRAINT `app_data_states_updated_by_foreign` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `app_data_states`
--

LOCK TABLES `app_data_states` WRITE;
/*!40000 ALTER TABLE `app_data_states` DISABLE KEYS */;
INSERT INTO `app_data_states` VALUES ('simap-global',1,1,1,'2026-10-16 02:17:31','2026-10-16 02:17:31');
/*!40000 ALTER TABLE `app_data_states` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `app_module_records`
--

DROP TABLE IF EXISTS `app_module_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `app_module_records` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `module` varchar(100) NOT NULL,
  `record_key` varchar(191) NOT NULL,
  `position` int(10) unsigned NOT NULL DEFAULT 0,
  `is_collection` tinyint(1) NOT NULL DEFAULT 1,
  `is_empty` tinyint(1) NOT NULL DEFAULT 0,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`payload`)),
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `app_module_records_module_position_unique` (`module`,`position`),
  KEY `app_module_records_updated_by_foreign` (`updated_by`),
  KEY `app_module_records_module_index` (`module`),
  CONSTRAINT `app_module_records_updated_by_foreign` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=146 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `app_module_records`
--

LOCK TABLES `app_module_records` WRITE;
/*!40000 ALTER TABLE `app_module_records` DISABLE KEYS */;
INSERT INTO `app_module_records` VALUES (1,'activePeriode','row-0',0,0,0,'\"2025-S2\"',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(2,'caborList','CAB-01',0,1,0,'{\"id_cabor\":\"CAB-01\",\"nama_cabor\":\"Futsal\",\"kategori_olahraga\":\"Permainan\",\"induk_organisasi\":\"AFK Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(3,'caborList','CAB-02',1,1,0,'{\"id_cabor\":\"CAB-02\",\"nama_cabor\":\"Sepak Bola\",\"kategori_olahraga\":\"Permainan\",\"induk_organisasi\":\"PSSI Askot Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(4,'caborList','CAB-03',2,1,0,'{\"id_cabor\":\"CAB-03\",\"nama_cabor\":\"Bulu Tangkis\",\"kategori_olahraga\":\"Permainan\",\"induk_organisasi\":\"PBSI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(5,'caborList','CAB-04',3,1,0,'{\"id_cabor\":\"CAB-04\",\"nama_cabor\":\"Bola Basket\",\"kategori_olahraga\":\"Permainan\",\"induk_organisasi\":\"PERBASI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(6,'caborList','CAB-05',4,1,0,'{\"id_cabor\":\"CAB-05\",\"nama_cabor\":\"Bola Voli\",\"kategori_olahraga\":\"Permainan\",\"induk_organisasi\":\"PBVSI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(7,'caborList','CAB-06',5,1,0,'{\"id_cabor\":\"CAB-06\",\"nama_cabor\":\"Pencak Silat\",\"kategori_olahraga\":\"Bela Diri\",\"induk_organisasi\":\"IPSI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(8,'caborList','CAB-07',6,1,0,'{\"id_cabor\":\"CAB-07\",\"nama_cabor\":\"Taekwondo\",\"kategori_olahraga\":\"Bela Diri\",\"induk_organisasi\":\"TI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(9,'caborList','CAB-08',7,1,0,'{\"id_cabor\":\"CAB-08\",\"nama_cabor\":\"Karate\",\"kategori_olahraga\":\"Bela Diri\",\"induk_organisasi\":\"FORKI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(10,'caborList','CAB-09',8,1,0,'{\"id_cabor\":\"CAB-09\",\"nama_cabor\":\"Atletik\",\"kategori_olahraga\":\"Terukur\",\"induk_organisasi\":\"PASI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(11,'caborList','CAB-10',9,1,0,'{\"id_cabor\":\"CAB-10\",\"nama_cabor\":\"Renang\",\"kategori_olahraga\":\"Terukur\",\"induk_organisasi\":\"PRSI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(12,'caborList','CAB-11',10,1,0,'{\"id_cabor\":\"CAB-11\",\"nama_cabor\":\"Catur\",\"kategori_olahraga\":\"Akurasi\",\"induk_organisasi\":\"PERCASI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(13,'caborList','CAB-12',11,1,0,'{\"id_cabor\":\"CAB-12\",\"nama_cabor\":\"Panahan\",\"kategori_olahraga\":\"Akurasi\",\"induk_organisasi\":\"PERPANI Kota Cirebon\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(14,'pemudaList','PMD-001',0,1,0,'{\"id_pemuda\":\"PMD-001\",\"kode_registrasi\":\"PMD-KJK-2025-001\",\"nama_inisial\":\"AR (Pemuda Kejaksan)\",\"kecamatan\":\"Kejaksan\",\"kelurahan\":\"Kebonbaru\",\"kelompok_usia\":\"19-24 Tahun\",\"jenis_kelamin\":\"L\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Kewirausahaan\",\"organisasi_komunitas\":\"Komunitas Wirausaha Muda Kejaksan\",\"status_prestasi\":\"Pernah Berprestasi\",\"created_at\":\"2025-02-10\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(15,'pemudaList','PMD-002',1,1,0,'{\"id_pemuda\":\"PMD-002\",\"kode_registrasi\":\"PMD-KSB-2025-002\",\"nama_inisial\":\"DN (Pemudi Kesambi)\",\"kecamatan\":\"Kesambi\",\"kelurahan\":\"Sunyaragi\",\"kelompok_usia\":\"19-24 Tahun\",\"jenis_kelamin\":\"P\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Teknologi & Inovasi\",\"organisasi_komunitas\":\"Cirebon Developer Youth Club\",\"status_prestasi\":\"Pernah Berprestasi\",\"created_at\":\"2025-02-12\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(16,'pemudaList','PMD-003',2,1,0,'{\"id_pemuda\":\"PMD-003\",\"kode_registrasi\":\"PMD-HJM-2025-003\",\"nama_inisial\":\"RZ (Pemuda Harjamukti)\",\"kecamatan\":\"Harjamukti\",\"kelurahan\":\"Larangan\",\"kelompok_usia\":\"16-18 Tahun\",\"jenis_kelamin\":\"L\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Olahraga\",\"organisasi_komunitas\":\"Klub Atletik Pelajar Harjamukti\",\"status_prestasi\":\"Pernah Berprestasi\",\"created_at\":\"2025-02-14\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(17,'pemudaList','PMD-004',3,1,0,'{\"id_pemuda\":\"PMD-004\",\"kode_registrasi\":\"PMD-LMW-2025-004\",\"nama_inisial\":\"ST (Pemudi Lemahwungkuk)\",\"kecamatan\":\"Lemahwungkuk\",\"kelurahan\":\"Panjunan\",\"kelompok_usia\":\"25-30 Tahun\",\"jenis_kelamin\":\"P\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Seni & Budaya\",\"organisasi_komunitas\":\"Sanggar Seni Tari Sintren Pesisir\",\"status_prestasi\":\"Pernah Berprestasi\",\"created_at\":\"2025-02-15\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(18,'pemudaList','PMD-005',4,1,0,'{\"id_pemuda\":\"PMD-005\",\"kode_registrasi\":\"PMD-PKL-2025-005\",\"nama_inisial\":\"MA (Pemuda Pekalipan)\",\"kecamatan\":\"Pekalipan\",\"kelurahan\":\"Pekalipan\",\"kelompok_usia\":\"19-24 Tahun\",\"jenis_kelamin\":\"L\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Sosial & Relawan\",\"organisasi_komunitas\":\"Karang Taruna Tunas Bangsa\",\"status_prestasi\":\"Belum\",\"created_at\":\"2025-02-16\"}',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(19,'pemudaList','PMD-006',5,1,0,'{\"id_pemuda\":\"PMD-006\",\"kode_registrasi\":\"PMD-KJK-2025-006\",\"nama_inisial\":\"IK (Pemuda Kejaksan)\",\"kecamatan\":\"Kejaksan\",\"kelurahan\":\"Sukapura\",\"kelompok_usia\":\"16-18 Tahun\",\"jenis_kelamin\":\"P\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Olahraga\",\"organisasi_komunitas\":\"PB Bina Taruna Bulu Tangkis\",\"status_prestasi\":\"Pernah Berprestasi\",\"created_at\":\"2025-02-18\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(20,'pemudaList','PMD-007',6,1,0,'{\"id_pemuda\":\"PMD-007\",\"kode_registrasi\":\"PMD-KSB-2025-007\",\"nama_inisial\":\"FD (Pemuda Kesambi)\",\"kecamatan\":\"Kesambi\",\"kelurahan\":\"Drajat\",\"kelompok_usia\":\"25-30 Tahun\",\"jenis_kelamin\":\"L\",\"status_aktif\":\"Cukup Aktif\",\"bidang_minat\":\"Kepemimpinan & Organisasi\",\"organisasi_komunitas\":\"Forum Komunikasi Pemuda Cirebon\",\"status_prestasi\":\"Belum\",\"created_at\":\"2025-02-20\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(21,'pemudaList','PMD-008',7,1,0,'{\"id_pemuda\":\"PMD-008\",\"kode_registrasi\":\"PMD-HJM-2025-008\",\"nama_inisial\":\"NL (Pemudi Harjamukti)\",\"kecamatan\":\"Harjamukti\",\"kelurahan\":\"Kecapi\",\"kelompok_usia\":\"19-24 Tahun\",\"jenis_kelamin\":\"P\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Lingkungan Hidup\",\"organisasi_komunitas\":\"Eco Youth Movement Cirebon\",\"status_prestasi\":\"Pernah Berprestasi\",\"created_at\":\"2025-02-22\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(22,'pemudaList','PMD-009',8,1,0,'{\"id_pemuda\":\"PMD-009\",\"kode_registrasi\":\"PMD-LMW-2025-009\",\"nama_inisial\":\"AP (Pemuda Lemahwungkuk)\",\"kecamatan\":\"Lemahwungkuk\",\"kelurahan\":\"Pegambiran\",\"kelompok_usia\":\"16-18 Tahun\",\"jenis_kelamin\":\"L\",\"status_aktif\":\"Non-Aktif\",\"bidang_minat\":\"Kewirausahaan\",\"organisasi_komunitas\":\"-\",\"status_prestasi\":\"Belum\",\"created_at\":\"2025-02-25\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(23,'pemudaList','PMD-010',9,1,0,'{\"id_pemuda\":\"PMD-010\",\"kode_registrasi\":\"PMD-PKL-2025-010\",\"nama_inisial\":\"GS (Pemuda Pekalipan)\",\"kecamatan\":\"Pekalipan\",\"kelurahan\":\"Jagasatru\",\"kelompok_usia\":\"19-24 Tahun\",\"jenis_kelamin\":\"L\",\"status_aktif\":\"Aktif\",\"bidang_minat\":\"Keagamaan\",\"organisasi_komunitas\":\"Remaja Masjid Kota Cirebon\",\"status_prestasi\":\"Belum\",\"created_at\":\"2025-03-01\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(24,'prestasiList','PRS-001',0,1,0,'{\"id_prestasi\":\"PRS-001\",\"id_pemuda\":\"PMD-003\",\"nama_atlet_pemuda\":\"R. Zulkifli (Pelajar Atlet Harjamukti)\",\"kecamatan\":\"Harjamukti\",\"bidang\":\"Olahraga\",\"nama_prestasi\":\"Medali Emas Lari 100m Putra\",\"kejuaraan_event\":\"Kejuaraan Atletik Antar Pelajar Jawa Barat 2025\",\"tingkat\":\"Provinsi\",\"peringkat\":\"Medali Emas\",\"tahun\":2025,\"cabor_or_kategori\":\"Atletik\",\"keterangan\":\"Mencatatkan rekor waktu 10.88 detik dan lolos ke tahap seleksi nasional\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(25,'prestasiList','PRS-002',1,1,0,'{\"id_prestasi\":\"PRS-002\",\"id_pemuda\":\"PMD-006\",\"nama_atlet_pemuda\":\"Indah Kusuma (Atlet Bulu Tangkis Kejaksan)\",\"kecamatan\":\"Kejaksan\",\"bidang\":\"Olahraga\",\"nama_prestasi\":\"Juara 1 Tunggal Putri U-18\",\"kejuaraan_event\":\"Sirkuit Bulu Tangkis Wilayah III Cirebon\",\"tingkat\":\"Kota\",\"peringkat\":\"Juara 1\",\"tahun\":2025,\"cabor_or_kategori\":\"Bulu Tangkis\",\"keterangan\":\"Mewakili kontingen Kota Cirebon ke tingkat POPDA Jabar\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(26,'prestasiList','PRS-003',2,1,0,'{\"id_prestasi\":\"PRS-003\",\"id_pemuda\":\"PMD-002\",\"nama_atlet_pemuda\":\"Dewi Novitasari (Inovator Muda Kesambi)\",\"kecamatan\":\"Kesambi\",\"bidang\":\"Teknologi\",\"nama_prestasi\":\"Best Innovation Prototype Smart Waste City\",\"kejuaraan_event\":\"West Java Youth Innovation & Technology Festival 2025\",\"tingkat\":\"Provinsi\",\"peringkat\":\"Juara 1\",\"tahun\":2025,\"cabor_or_kategori\":\"Teknologi & Inovasi\",\"keterangan\":\"Aplikasi pengelolaan bank sampah digital berbasis masyarakat\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(27,'prestasiList','PRS-004',3,1,0,'{\"id_prestasi\":\"PRS-004\",\"id_pemuda\":\"PMD-001\",\"nama_atlet_pemuda\":\"Ahmad Raihan (Wirausaha Muda Kejaksan)\",\"kecamatan\":\"Kejaksan\",\"bidang\":\"Kewirausahaan\",\"nama_prestasi\":\"Top 5 Finalis Wirausaha Muda Pemula Kemenpora\",\"kejuaraan_event\":\"Apresiasi Wirausaha Muda Berprestasi Nasional 2025\",\"tingkat\":\"Nasional\",\"peringkat\":\"Finalis\",\"tahun\":2025,\"cabor_or_kategori\":\"Kewirausahaan Kuliner Olahan Mangga Cirebon\",\"keterangan\":\"Mengembangkan ekosistem olahan produk UMKM khas pesisir Cirebon\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(28,'prestasiList','PRS-005',4,1,0,'{\"id_prestasi\":\"PRS-005\",\"id_pemuda\":\"PMD-004\",\"nama_atlet_pemuda\":\"Siti Tarwiyah (Seniman Muda Lemahwungkuk)\",\"kecamatan\":\"Lemahwungkuk\",\"bidang\":\"Seni Budaya\",\"nama_prestasi\":\"Penyaji Terbaik Seni Tradisi Kreasi Muda\",\"kejuaraan_event\":\"Festival Budaya Keraton Nusantara & Pesisir\",\"tingkat\":\"Nasional\",\"peringkat\":\"Juara 1\",\"tahun\":2024,\"cabor_or_kategori\":\"Seni & Budaya\",\"keterangan\":\"Pelestarian seni tari Sintren dan Topeng Cirebon\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(29,'prestasiList','PRS-006',5,1,0,'{\"id_prestasi\":\"PRS-006\",\"nama_atlet_pemuda\":\"Tim Futsal Pelajar Kota Cirebon\",\"kecamatan\":\"Kesambi\",\"bidang\":\"Olahraga\",\"nama_prestasi\":\"Runner-up Kejurda Futsal U-20 Jawa Barat\",\"kejuaraan_event\":\"Kejuaraan Daerah Futsal Pelajar Jawa Barat 2024\",\"tingkat\":\"Provinsi\",\"peringkat\":\"Juara 2\",\"tahun\":2024,\"cabor_or_kategori\":\"Futsal\",\"keterangan\":\"Pertandingan final sengit di GOR Bima Cirebon\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(30,'prestasiList','PRS-007',6,1,0,'{\"id_prestasi\":\"PRS-007\",\"nama_atlet_pemuda\":\"Satria Bayu (Atlet Pencak Silat Pekalipan)\",\"kecamatan\":\"Pekalipan\",\"bidang\":\"Olahraga\",\"nama_prestasi\":\"Medali Emas Kelas C Putra\",\"kejuaraan_event\":\"Kejuaraan Pencak Silat Cirebon Open Championship 2025\",\"tingkat\":\"Kota\",\"peringkat\":\"Medali Emas\",\"tahun\":2025,\"cabor_or_kategori\":\"Pencak Silat\",\"keterangan\":\"Perguruan Silat Pesisir Pekalipan\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(31,'kegiatanList','KGT-001',0,1,0,'{\"id_kegiatan\":\"KGT-001\",\"nama_kegiatan\":\"Pelatihan Kewirausahaan & Inkubasi Bisnis Pemuda Kota Cirebon 2025\",\"bidang_utama\":\"Kepemudaan\",\"bidang_induk\":\"Bidang Kepemudaan\",\"klasifikasi_pilar\":\"Pemberdayaan dan Pengembangan Pemuda\",\"kategori_bentuk_kegiatan\":\"Pelatihan & Inkubasi Bisnis\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":22,\"kategori\":\"Pemberdayaan & Kewirausahaan\",\"tanggal_mulai\":\"2025-03-05\",\"tanggal_selesai\":\"2025-03-07\",\"lokasi\":\"Aula Gedung Pemuda Cirebon, Kesambi\",\"kecamatan\":\"Kesambi\",\"jumlah_peserta\":120,\"jumlah_peserta_pemuda\":112,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Melahirkan 24 proposal bisnis rintisan pemuda dan 10 produk UMKM terdaftar sertifikasi\",\"anggaran_sumber\":\"APBD DISPORA 2025\",\"keterangan\":\"Menghadirkan narasumber dari praktisi bisnis digital dan perbankan syariah\",\"penanggung_jawab\":\"Seksi Kewirausahaan Pemuda\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-03-01 08:30:00\",\"created_at\":\"2025-03-01\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(32,'kegiatanList','KGT-002',1,1,0,'{\"id_kegiatan\":\"KGT-002\",\"nama_kegiatan\":\"Pekan Olahraga Pelajar Kota Cirebon (POPKOT) 2025\",\"bidang_utama\":\"Keolahragaan\",\"bidang_induk\":\"Bidang Keolahragaan\",\"klasifikasi_pilar\":\"Pengembangan Organisasi dan Olahraga\",\"kategori_bentuk_kegiatan\":\"Pekan Olahraga Pelajar\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":18,\"kategori\":\"Kompetisi Pelajar & Pemuda\",\"id_cabor\":\"CAB-01\",\"nama_cabor\":\"Multi-Cabang (10 Cabor)\",\"tanggal_mulai\":\"2025-04-14\",\"tanggal_selesai\":\"2025-04-20\",\"lokasi\":\"Kompleks Stadion Bima Kota Cirebon\",\"kecamatan\":\"Kesambi\",\"jumlah_peserta\":850,\"jumlah_peserta_pemuda\":810,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Menjaring 45 bibit atlet berprestasi untuk kontingen POPDA Jawa Barat\",\"anggaran_sumber\":\"APBD DISPORA & KONI Kota Cirebon\",\"keterangan\":\"Diikuti pelajar SMP/SMA dan pemuda dari 5 kecamatan\",\"penanggung_jawab\":\"Bidang Pembudayaan Olahraga\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-04-01 09:15:00\",\"created_at\":\"2025-04-01\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(33,'kegiatanList','KGT-003',2,1,0,'{\"id_kegiatan\":\"KGT-003\",\"nama_kegiatan\":\"Kemah Bakti Pemuda & Dialog Kepemimpinan Pesisir\",\"bidang_utama\":\"Kepemudaan\",\"bidang_induk\":\"Bidang Kepemudaan\",\"klasifikasi_pilar\":\"Pengembangan Kapasitas dan Kepramukaan\",\"kategori_bentuk_kegiatan\":\"Kemah Bakti & Dialog Kepemimpinan\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":20,\"kategori\":\"Kepemimpinan & Sosial\",\"tanggal_mulai\":\"2025-05-10\",\"tanggal_selesai\":\"2025-05-12\",\"lokasi\":\"Taman Wisata Alam Ade Irma Suryani & Kawasan Lemahwungkuk\",\"kecamatan\":\"Lemahwungkuk\",\"jumlah_peserta\":180,\"jumlah_peserta_pemuda\":175,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Deklarasi Pemuda Pesisir Bebas Sampah Plastik dan pembentukan 5 posko relawan kebencanaan\",\"anggaran_sumber\":\"APBD DISPORA 2025\",\"keterangan\":\"Kolaborasi Forum Karang Taruna dan KNPI Kota Cirebon\",\"penanggung_jawab\":\"Seksi Kepemimpinan Pemuda\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-05-02 10:00:00\",\"created_at\":\"2025-05-02\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(34,'kegiatanList','KGT-004',3,1,0,'{\"id_kegiatan\":\"KGT-004\",\"nama_kegiatan\":\"Cirebon Youth Digital Fest & Hackathon Inovasi\",\"bidang_utama\":\"Kepemudaan\",\"bidang_induk\":\"Bidang Kepemudaan\",\"klasifikasi_pilar\":\"Pemberdayaan dan Pengembangan Pemuda\",\"kategori_bentuk_kegiatan\":\"Hackathon Inovasi\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":23,\"kategori\":\"Teknologi & Kreatif\",\"tanggal_mulai\":\"2025-06-20\",\"tanggal_selesai\":\"2025-06-22\",\"lokasi\":\"Auditorium Grage City Mall, Kejaksan\",\"kecamatan\":\"Kejaksan\",\"jumlah_peserta\":220,\"jumlah_peserta_pemuda\":205,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Dihasilkan 12 purwarupa aplikasi layanan publik dan lingkungan untuk Kota Cirebon\",\"anggaran_sumber\":\"APBD DISPORA & Swasta Sponsorship\",\"keterangan\":\"Kemitraan dengan universitas dan komunitas IT lokal Cirebon\",\"penanggung_jawab\":\"Bidang Kepemudaan\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-06-10 11:20:00\",\"created_at\":\"2025-06-10\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(35,'kegiatanList','KGT-005',4,1,0,'{\"id_kegiatan\":\"KGT-005\",\"nama_kegiatan\":\"Festival Olahraga Tradisional & Senam Massal Pemuda Harjamukti\",\"bidang_utama\":\"Keolahragaan\",\"bidang_induk\":\"Bidang Keolahragaan\",\"klasifikasi_pilar\":\"Pengembangan Organisasi dan Olahraga\",\"kategori_bentuk_kegiatan\":\"Festival Olahraga Tradisional\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":21,\"kategori\":\"Olahraga Tradisional & Rekreasi\",\"tanggal_mulai\":\"2025-07-15\",\"tanggal_selesai\":\"2025-07-16\",\"lokasi\":\"Lapangan Kebon Pelok, Harjamukti\",\"kecamatan\":\"Harjamukti\",\"jumlah_peserta\":340,\"jumlah_peserta_pemuda\":260,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Meningkatkan kebugaran jasmani masyarakat pemuda serta melestarikan olahraga egrang, gobak sodor, dan dagongan\",\"anggaran_sumber\":\"APBD DISPORA 2025\",\"keterangan\":\"Bekerja sama dengan KORMI Kota Cirebon\",\"penanggung_jawab\":\"Seksi Olahraga Rekreasi\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-07-01 14:00:00\",\"created_at\":\"2025-07-01\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(36,'kegiatanList','KGT-006',5,1,0,'{\"id_kegiatan\":\"KGT-006\",\"nama_kegiatan\":\"Turnamen Futsal Antar Kelurahan Piala DISPORA Pekalipan 2025\",\"bidang_utama\":\"Keolahragaan\",\"bidang_induk\":\"Bidang Keolahragaan\",\"klasifikasi_pilar\":\"Pemberdayaan dan Organisasi Keolahragaan\",\"kategori_bentuk_kegiatan\":\"Turnamen Futsal\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":20,\"kategori\":\"Kompetisi Pemuda\",\"id_cabor\":\"CAB-01\",\"nama_cabor\":\"Futsal\",\"tanggal_mulai\":\"2025-08-08\",\"tanggal_selesai\":\"2025-08-11\",\"lokasi\":\"Cirebon Futsal Center, Pekalipan\",\"kecamatan\":\"Pekalipan\",\"jumlah_peserta\":190,\"jumlah_peserta_pemuda\":180,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Tim Kelurahan Jagasatru meraih juara pertama, kondusif tanpa insiden\",\"anggaran_sumber\":\"APBD DISPORA 2025\",\"keterangan\":\"Mendorong sportivitas antar pemuda tingkat kelurahan se-Pekalipan\",\"penanggung_jawab\":\"Bidang Pembudayaan Olahraga\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-08-01 13:45:00\",\"created_at\":\"2025-08-01\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(37,'kegiatanList','KGT-007',6,1,0,'{\"id_kegiatan\":\"KGT-007\",\"nama_kegiatan\":\"Workshop Manajemen Organisasi Kepemudaan & Tata Kelola Keuangan\",\"bidang_utama\":\"Kepemudaan\",\"bidang_induk\":\"Bidang Kepemudaan\",\"klasifikasi_pilar\":\"Pengembangan Kapasitas dan Kepramukaan\",\"kategori_bentuk_kegiatan\":\"Workshop Manajemen Organisasi\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":24,\"kategori\":\"Kapasitas Organisasi\",\"tanggal_mulai\":\"2025-09-12\",\"tanggal_selesai\":\"2025-09-13\",\"lokasi\":\"Hotel Prima Cirebon, Kejaksan\",\"kecamatan\":\"Kejaksan\",\"jumlah_peserta\":95,\"jumlah_peserta_pemuda\":90,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"40 organisasi kepemudaan terverifikasi administrasi legal dan pelaporan kegiatan\",\"anggaran_sumber\":\"APBD DISPORA 2025\",\"keterangan\":\"Materi penyusunan LPJ kegiatan dan tata kelola organisasi modern\",\"penanggung_jawab\":\"Bidang Kepemudaan\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-09-01 15:30:00\",\"created_at\":\"2025-09-01\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(38,'kegiatanList','KGT-008',7,1,0,'{\"id_kegiatan\":\"KGT-008\",\"nama_kegiatan\":\"Kejuaraan Taekwondo Antar Pelajar & Pemuda Se-Kota Cirebon 2025\",\"bidang_utama\":\"Keolahragaan\",\"bidang_induk\":\"Bidang Keolahragaan\",\"klasifikasi_pilar\":\"Pengembangan Organisasi dan Olahraga\",\"kategori_bentuk_kegiatan\":\"Kejuaraan Bela Diri\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":17,\"kategori\":\"Kompetisi Bela Diri\",\"id_cabor\":\"CAB-07\",\"nama_cabor\":\"Taekwondo\",\"tanggal_mulai\":\"2025-10-18\",\"tanggal_selesai\":\"2025-10-20\",\"lokasi\":\"Sport Hall Bima, Kesambi\",\"kecamatan\":\"Kesambi\",\"jumlah_peserta\":310,\"jumlah_peserta_pemuda\":285,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Terpilih 18 atlet cadet dan junior untuk pemusatan latihan daerah (Pelatda Cirebon)\",\"anggaran_sumber\":\"APBD & Swadaya Pengcab TI\",\"keterangan\":\"Diikuti 22 dojang dari 5 kecamatan Kota Cirebon\",\"penanggung_jawab\":\"Seksi Olahraga Prestasi\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-10-05 16:10:00\",\"created_at\":\"2025-10-05\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(39,'kegiatanList','KGT-009',8,1,0,'{\"id_kegiatan\":\"KGT-009\",\"nama_kegiatan\":\"Rapat Koordinasi Evaluasi Program Kerja & BMD Triwulan IV\",\"bidang_utama\":\"Kepemudaan\",\"bidang_induk\":\"Sekretariatan\",\"klasifikasi_pilar\":\"Program\",\"kategori_bentuk_kegiatan\":\"Rapat Koordinasi\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":28,\"kategori\":\"Perencanaan & Evaluasi Program\",\"tanggal_mulai\":\"2025-11-15\",\"tanggal_selesai\":\"2025-11-15\",\"lokasi\":\"Ruang Rapat DISPORA Gedung Pemuda Cirebon\",\"kecamatan\":\"Kesambi\",\"jumlah_peserta\":45,\"jumlah_peserta_pemuda\":30,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Sinkronisasi serapan anggaran program kepemudaan dan inventarisasi aset sarana olahraga\",\"anggaran_sumber\":\"DPA Sekretariatan DISPORA 2025\",\"keterangan\":\"Dihadiri seluruh kasubbag dan koordinator seksi dinas\",\"penanggung_jawab\":\"Subbag Program & Keuangan\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-11-15 10:00:00\",\"created_at\":\"2025-11-15\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(40,'kegiatanList','KGT-010',9,1,0,'{\"id_kegiatan\":\"KGT-010\",\"nama_kegiatan\":\"Peminjaman dan Pemeliharaan Sarana GOR Bima Madya\",\"bidang_utama\":\"Keolahragaan\",\"bidang_induk\":\"Unit Pelaksana\",\"klasifikasi_pilar\":\"Peminjaman Sarana Prasarana Olahraga\",\"kategori_bentuk_kegiatan\":\"Peminjaman Sarana Prasarana\",\"jenis_lokasi\":\"Dalam Kota\",\"usia_responden\":24,\"kategori\":\"Pelayanan Fasilitas Olahraga\",\"tanggal_mulai\":\"2025-12-05\",\"tanggal_selesai\":\"2025-12-07\",\"lokasi\":\"Kompleks Stadion Bima Kota Cirebon\",\"kecamatan\":\"Kesambi\",\"jumlah_peserta\":160,\"jumlah_peserta_pemuda\":140,\"status_kegiatan\":\"Terlaksana\",\"hasil_kegiatan\":\"Fasilitasi gelanggang olahraga untuk latihan bersama pemuda dan atlet daerah berjalan tertib\",\"anggaran_sumber\":\"Operasional Unit Pelaksana 2025\",\"keterangan\":\"Pemanfaatan sarana prasarana olahraga publik Kota Cirebon\",\"penanggung_jawab\":\"Unit Pelaksana Fasilitas Olahraga\",\"user_input\":\"Admin DISPORA\",\"waktu_input\":\"2025-12-05 14:30:00\",\"created_at\":\"2025-12-05\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(41,'kegiatanOlahragaList','KOR-001',0,1,0,'{\"id_kegiatan_olahraga\":\"KOR-001\",\"nama_kegiatan\":\"Kejurkot Bulu Tangkis Walikota Cup 2025\",\"cabor\":\"Bulu Tangkis\",\"kategori_event\":\"Kejuaraan Kota\",\"kecamatan\":\"Kesambi\",\"lokasi\":\"GOR Bima Sport Hall, Kesambi\",\"tanggal\":\"2025-04-18\",\"jumlah_peserta\":160,\"jumlah_peserta_pemuda\":145,\"jumlah_atlet\":120,\"tingkat_kegiatan\":\"Kota\",\"hasil_prestasi\":\"Klub PB Bina Taruna juara umum dengan 4 emas, 2 perak\",\"status\":\"Terlaksana\",\"keterangan\":\"Pertandingan tunggal dan ganda putra/putri U-15 s.d U-19\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(42,'kegiatanOlahragaList','KOR-002',1,1,0,'{\"id_kegiatan_olahraga\":\"KOR-002\",\"nama_kegiatan\":\"Turnamen Sepak Bola U-20 Piala DISPORA Cirebon\",\"cabor\":\"Sepak Bola\",\"kategori_event\":\"Pekan Olahraga\",\"kecamatan\":\"Kesambi\",\"lokasi\":\"Stadion Utama Bima, Kesambi\",\"tanggal\":\"2025-05-24\",\"jumlah_peserta\":280,\"jumlah_peserta_pemuda\":270,\"jumlah_atlet\":220,\"tingkat_kegiatan\":\"Kota\",\"hasil_prestasi\":\"PS Kejaksan Utama keluar sebagai Kampiun\",\"status\":\"Terlaksana\",\"keterangan\":\"Format setengah kompetisi diikuti 12 klub perwakilan kelurahan\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(43,'kegiatanOlahragaList','KOR-003',2,1,0,'{\"id_kegiatan_olahraga\":\"KOR-003\",\"nama_kegiatan\":\"Cirebon Open Atletik Sprint & Estafet 2025\",\"cabor\":\"Atletik\",\"kategori_event\":\"Kejuaraan Kota\",\"kecamatan\":\"Harjamukti\",\"lokasi\":\"Lintasan Atletik Bima Harjamukti\",\"tanggal\":\"2025-07-20\",\"jumlah_peserta\":190,\"jumlah_peserta_pemuda\":175,\"jumlah_atlet\":140,\"tingkat_kegiatan\":\"Kota\",\"hasil_prestasi\":\"3 atlet pemuda memecahkan rekor waktu sprint 100m lokal\",\"status\":\"Terlaksana\",\"keterangan\":\"Kategori Lari 100m, 200m, 400m, dan Estafet 4x100m\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(44,'kegiatanOlahragaList','KOR-004',3,1,0,'{\"id_kegiatan_olahraga\":\"KOR-004\",\"nama_kegiatan\":\"Invitasi Bola Basket Antar Klub Pemuda Cirebon\",\"cabor\":\"Bola Basket\",\"kategori_event\":\"Turnamen Terbuka\",\"kecamatan\":\"Kejaksan\",\"lokasi\":\"Lapangan Basket Outdoor Alun-Alun Kejaksan\",\"tanggal\":\"2025-09-05\",\"jumlah_peserta\":140,\"jumlah_peserta_pemuda\":130,\"jumlah_atlet\":96,\"tingkat_kegiatan\":\"Kota\",\"hasil_prestasi\":\"Klub Cirebon Ballers meraih Trofi Juara 1 Divisi Pemuda\",\"status\":\"Terlaksana\",\"keterangan\":\"Sistem 3x3 dan 5x5 full match\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(45,'kegiatanOlahragaList','KOR-005',4,1,0,'{\"id_kegiatan_olahraga\":\"KOR-005\",\"nama_kegiatan\":\"Pencak Silat Kejuaraan Pasanggiri Pesisir\",\"cabor\":\"Pencak Silat\",\"kategori_event\":\"Festival Olahraga\",\"kecamatan\":\"Lemahwungkuk\",\"lokasi\":\"Halaman Keraton Kasepuhan, Lemahwungkuk\",\"tanggal\":\"2025-10-12\",\"jumlah_peserta\":210,\"jumlah_peserta_pemuda\":185,\"jumlah_atlet\":150,\"tingkat_kegiatan\":\"Kota\",\"hasil_prestasi\":\"Paguron Pesisir Kasepuhan dinobatkan sebagai Kontingen Terbaik\",\"status\":\"Terlaksana\",\"keterangan\":\"Kategori Tanding dan Jurus Seni Tradisi Jawa Barat\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(46,'monevList','MNV-2024-S1-01',0,1,0,'{\"id_monev\":\"MNV-2024-S1-01\",\"periode\":\"2024-S1\",\"tahun\":2024,\"semester\":\"Semester 1\",\"kecamatan\":\"Kejaksan\",\"jumlah_pemuda_terdata\":620,\"jumlah_pemuda_aktif\":360,\"jumlah_pemuda_berprestasi\":38,\"jumlah_organisasi\":14,\"bidang_minat_dominan\":\"Kewirausahaan\",\"jumlah_kegiatan\":8,\"tingkat_keaktifan_pct\":58.06,\"temuan_lapangan\":\"Minat wirausaha kuliner dan jasa digital sangat tinggi di pusat kota, namun sarana inkubasi masih terbatas.\",\"rekomendasi_kebijakan\":\"Perluas kemitraan ruang kerja bersama (coworking) dan sertifikasi halal gratis untuk wirausaha muda.\",\"catatan\":\"Koordinasi dengan Disdagin dan Karang Taruna Kejaksan berjalan baik.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2024-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(47,'monevList','MNV-2024-S1-02',1,1,0,'{\"id_monev\":\"MNV-2024-S1-02\",\"periode\":\"2024-S1\",\"tahun\":2024,\"semester\":\"Semester 1\",\"kecamatan\":\"Kesambi\",\"jumlah_pemuda_terdata\":810,\"jumlah_pemuda_aktif\":520,\"jumlah_pemuda_berprestasi\":52,\"jumlah_organisasi\":20,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":12,\"tingkat_keaktifan_pct\":64.2,\"temuan_lapangan\":\"Kompleks olahraga Bima menjadi episentrum aktivitas pemuda, fasilitas cabor cukup lengkap.\",\"rekomendasi_kebijakan\":\"Optimalisasi pemeliharaan venue atletik dan penambahan jadwal latihan pembinaan atlet muda.\",\"catatan\":\"Kecamatan dengan jumlah organisasi kepemudaan terdaftar terbanyak.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2024-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(48,'monevList','MNV-2024-S1-03',2,1,0,'{\"id_monev\":\"MNV-2024-S1-03\",\"periode\":\"2024-S1\",\"tahun\":2024,\"semester\":\"Semester 1\",\"kecamatan\":\"Lemahwungkuk\",\"jumlah_pemuda_terdata\":530,\"jumlah_pemuda_aktif\":270,\"jumlah_pemuda_berprestasi\":24,\"jumlah_organisasi\":11,\"bidang_minat_dominan\":\"Seni & Budaya\",\"jumlah_kegiatan\":6,\"tingkat_keaktifan_pct\":50.94,\"temuan_lapangan\":\"Aktivitas pemuda didominasi sanggar budaya dan paguron silat tradisional pesisir.\",\"rekomendasi_kebijakan\":\"Beri bantuan stimulan perlengkapan gamelan dan wadah pameran seni reguler bulanan.\",\"catatan\":\"Butuh pendampingan legalitas sanggar seni muda.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2024-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(49,'monevList','MNV-2024-S1-04',3,1,0,'{\"id_monev\":\"MNV-2024-S1-04\",\"periode\":\"2024-S1\",\"tahun\":2024,\"semester\":\"Semester 1\",\"kecamatan\":\"Harjamukti\",\"jumlah_pemuda_terdata\":940,\"jumlah_pemuda_aktif\":540,\"jumlah_pemuda_berprestasi\":42,\"jumlah_organisasi\":22,\"bidang_minat_dominan\":\"Sosial & Relawan\",\"jumlah_kegiatan\":9,\"tingkat_keaktifan_pct\":57.45,\"temuan_lapangan\":\"Wilayah dengan populasi pemuda terluas di Kota Cirebon, antusiasme kegiatan sosial tinggi.\",\"rekomendasi_kebijakan\":\"Perlu pemerataan gelanggang remaja sub-wilayah selatan (Harjamukti selatan).\",\"catatan\":\"Aktivitas relawan lingkungan dan kepemudaan sangat proaktif.\",\"petugas_monev\":\"Ahmad Fauzi, S.Pd\",\"created_at\":\"2024-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(50,'monevList','MNV-2024-S1-05',4,1,0,'{\"id_monev\":\"MNV-2024-S1-05\",\"periode\":\"2024-S1\",\"tahun\":2024,\"semester\":\"Semester 1\",\"kecamatan\":\"Pekalipan\",\"jumlah_pemuda_terdata\":410,\"jumlah_pemuda_aktif\":215,\"jumlah_pemuda_berprestasi\":18,\"jumlah_organisasi\":9,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":5,\"tingkat_keaktifan_pct\":52.44,\"temuan_lapangan\":\"Kepadatan pemukiman tinggi, lapangan terbuka untuk olahraga umum terbatas.\",\"rekomendasi_kebijakan\":\"Pemanfaatan balai serbaguna kelurahan untuk cabor catur, bela diri, dan esport.\",\"catatan\":\"Minat turnamen futsal kelurahan tinggi.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2024-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(51,'monevList','MNV-2024-S2-01',5,1,0,'{\"id_monev\":\"MNV-2024-S2-01\",\"periode\":\"2024-S2\",\"tahun\":2024,\"semester\":\"Semester 2\",\"kecamatan\":\"Kejaksan\",\"jumlah_pemuda_terdata\":645,\"jumlah_pemuda_aktif\":410,\"jumlah_pemuda_berprestasi\":46,\"jumlah_organisasi\":15,\"bidang_minat_dominan\":\"Kewirausahaan\",\"jumlah_kegiatan\":10,\"tingkat_keaktifan_pct\":63.57,\"temuan_lapangan\":\"Terjadi kenaikan keaktifan setelah peluncuran program pendampingan wirausaha digital.\",\"rekomendasi_kebijakan\":\"Lanjutkan bootcamp coding dan e-commerce untuk pemuda putus sekolah.\",\"catatan\":\"Kolaborasi lintas sektor dinilai efektif.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2024-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(52,'monevList','MNV-2024-S2-02',6,1,0,'{\"id_monev\":\"MNV-2024-S2-02\",\"periode\":\"2024-S2\",\"tahun\":2024,\"semester\":\"Semester 2\",\"kecamatan\":\"Kesambi\",\"jumlah_pemuda_terdata\":840,\"jumlah_pemuda_aktif\":580,\"jumlah_pemuda_berprestasi\":65,\"jumlah_organisasi\":22,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":14,\"tingkat_keaktifan_pct\":69.05,\"temuan_lapangan\":\"Partisipasi kompetisi olahraga pelajar meningkat tajam berkat turnamen Piala Walikota.\",\"rekomendasi_kebijakan\":\"Tingkatkan standar gizi dan sport science untuk atlet junior.\",\"catatan\":\"Kesambi mempertahankan indeks keaktifan tertinggi se-Kota Cirebon.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2024-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(53,'monevList','MNV-2024-S2-03',7,1,0,'{\"id_monev\":\"MNV-2024-S2-03\",\"periode\":\"2024-S2\",\"tahun\":2024,\"semester\":\"Semester 2\",\"kecamatan\":\"Lemahwungkuk\",\"jumlah_pemuda_terdata\":550,\"jumlah_pemuda_aktif\":310,\"jumlah_pemuda_berprestasi\":32,\"jumlah_organisasi\":12,\"bidang_minat_dominan\":\"Seni & Budaya\",\"jumlah_kegiatan\":8,\"tingkat_keaktifan_pct\":56.36,\"temuan_lapangan\":\"Geliat sanggar seni muda pesisir mulai berkembang ke pertunjukan pariwisata keraton.\",\"rekomendasi_kebijakan\":\"Integrasikan kegiatan pemuda seni dengan agenda pariwisata Kota Cirebon.\",\"catatan\":\"Pemberian sertifikat seniman muda diapresiasi.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2024-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(54,'monevList','MNV-2024-S2-04',8,1,0,'{\"id_monev\":\"MNV-2024-S2-04\",\"periode\":\"2024-S2\",\"tahun\":2024,\"semester\":\"Semester 2\",\"kecamatan\":\"Harjamukti\",\"jumlah_pemuda_terdata\":980,\"jumlah_pemuda_aktif\":620,\"jumlah_pemuda_berprestasi\":54,\"jumlah_organisasi\":24,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":12,\"tingkat_keaktifan_pct\":63.27,\"temuan_lapangan\":\"Klub lari dan atletik pelajar berkembang pesat, antusiasme turnamen antar RW tinggi.\",\"rekomendasi_kebijakan\":\"Bangun fasilitas fitness outdoor di taman-taman publik Harjamukti.\",\"catatan\":\"Jumlah pemuda terdata bertambah signifikan.\",\"petugas_monev\":\"Ahmad Fauzi, S.Pd\",\"created_at\":\"2024-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(55,'monevList','MNV-2024-S2-05',9,1,0,'{\"id_monev\":\"MNV-2024-S2-05\",\"periode\":\"2024-S2\",\"tahun\":2024,\"semester\":\"Semester 2\",\"kecamatan\":\"Pekalipan\",\"jumlah_pemuda_terdata\":430,\"jumlah_pemuda_aktif\":250,\"jumlah_pemuda_berprestasi\":22,\"jumlah_organisasi\":10,\"bidang_minat_dominan\":\"Sosial & Relawan\",\"jumlah_kegiatan\":7,\"tingkat_keaktifan_pct\":58.14,\"temuan_lapangan\":\"Program kerja bakti relawan pemuda dan pembinaan bela diri silat meningkat.\",\"rekomendasi_kebijakan\":\"Beri subsidi sewa lapangan futsal untuk kompetisi pemuda Pekalipan.\",\"catatan\":\"Kemitraan dengan paguyuban warga berjalan harmonis.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2024-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(56,'monevList','MNV-2025-S1-01',10,1,0,'{\"id_monev\":\"MNV-2025-S1-01\",\"periode\":\"2025-S1\",\"tahun\":2025,\"semester\":\"Semester 1\",\"kecamatan\":\"Kejaksan\",\"jumlah_pemuda_terdata\":680,\"jumlah_pemuda_aktif\":490,\"jumlah_pemuda_berprestasi\":58,\"jumlah_organisasi\":17,\"bidang_minat_dominan\":\"Kewirausahaan\",\"jumlah_kegiatan\":12,\"tingkat_keaktifan_pct\":72.06,\"temuan_lapangan\":\"Inovasi digital dan bisnis pemuda tumbuh pesat. Kejaksan menjadi sentra wirausaha kreatif muda.\",\"rekomendasi_kebijakan\":\"Fasilitasi akses permodalan KUR Pemuda bekerja sama dengan BJB / Bank Bapas 69.\",\"catatan\":\"Keaktifan melampaui target Renstra (70%).\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2025-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(57,'monevList','MNV-2025-S1-02',11,1,0,'{\"id_monev\":\"MNV-2025-S1-02\",\"periode\":\"2025-S1\",\"tahun\":2025,\"semester\":\"Semester 1\",\"kecamatan\":\"Kesambi\",\"jumlah_pemuda_terdata\":890,\"jumlah_pemuda_aktif\":680,\"jumlah_pemuda_berprestasi\":78,\"jumlah_organisasi\":25,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":16,\"tingkat_keaktifan_pct\":76.4,\"temuan_lapangan\":\"Sentra pembinaan atlet muda Cirebon sangat dinamis. Banyak prestasi tingkat Jabar lahir dari Kesambi.\",\"rekomendasi_kebijakan\":\"Siapkan beasiswa atlet berprestasi untuk jenjang perguruan tinggi di Kota Cirebon.\",\"catatan\":\"Performa konsisten tertinggi di seluruh indikator.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2025-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(58,'monevList','MNV-2025-S1-03',12,1,0,'{\"id_monev\":\"MNV-2025-S1-03\",\"periode\":\"2025-S1\",\"tahun\":2025,\"semester\":\"Semester 1\",\"kecamatan\":\"Lemahwungkuk\",\"jumlah_pemuda_terdata\":590,\"jumlah_pemuda_aktif\":360,\"jumlah_pemuda_berprestasi\":40,\"jumlah_organisasi\":14,\"bidang_minat_dominan\":\"Seni & Budaya\",\"jumlah_kegiatan\":10,\"tingkat_keaktifan_pct\":61.02,\"temuan_lapangan\":\"Kawasan pesisir menunjukkan kebangkitan komunitas pemuda peduli cagar budaya dan lingkungan pantai.\",\"rekomendasi_kebijakan\":\"Buat agenda tahunan Youth Coastal Cultural Festival Lemahwungkuk.\",\"catatan\":\"Kenaikan keaktifan +4.66% dibanding periode sebelumnya.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2025-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(59,'monevList','MNV-2025-S1-04',13,1,0,'{\"id_monev\":\"MNV-2025-S1-04\",\"periode\":\"2025-S1\",\"tahun\":2025,\"semester\":\"Semester 1\",\"kecamatan\":\"Harjamukti\",\"jumlah_pemuda_terdata\":1050,\"jumlah_pemuda_aktif\":740,\"jumlah_pemuda_berprestasi\":68,\"jumlah_organisasi\":27,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":15,\"tingkat_keaktifan_pct\":70.48,\"temuan_lapangan\":\"Kuantitas pemuda aktif tertinggi di Kota Cirebon. Kegiatan olahraga masal direspon sangat antusias.\",\"rekomendasi_kebijakan\":\"Bangun Youth Center terintegrasi di Harjamukti untuk menampung minat olahraga dan inovasi.\",\"catatan\":\"Pertumbuhan pemuda aktif +19.35% dibanding 2024-S2.\",\"petugas_monev\":\"Ahmad Fauzi, S.Pd\",\"created_at\":\"2025-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(60,'monevList','MNV-2025-S1-05',14,1,0,'{\"id_monev\":\"MNV-2025-S1-05\",\"periode\":\"2025-S1\",\"tahun\":2025,\"semester\":\"Semester 1\",\"kecamatan\":\"Pekalipan\",\"jumlah_pemuda_terdata\":460,\"jumlah_pemuda_aktif\":295,\"jumlah_pemuda_berprestasi\":28,\"jumlah_organisasi\":12,\"bidang_minat_dominan\":\"Sosial & Relawan\",\"jumlah_kegiatan\":8,\"tingkat_keaktifan_pct\":64.13,\"temuan_lapangan\":\"Partisipasi pemuda dalam penataan kawasan perdagangan dan kepemudaan sosial semakin padu.\",\"rekomendasi_kebijakan\":\"Intensifkan pelatihan soft skills kepemimpinan dan manajemen kegiatan anak muda.\",\"catatan\":\"Keaktifan meningkat dari 58.14% ke 64.13%.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2025-06-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(61,'monevList','MNV-2025-S2-01',15,1,0,'{\"id_monev\":\"MNV-2025-S2-01\",\"periode\":\"2025-S2\",\"tahun\":2025,\"semester\":\"Semester 2\",\"kecamatan\":\"Kejaksan\",\"jumlah_pemuda_terdata\":710,\"jumlah_pemuda_aktif\":535,\"jumlah_pemuda_berprestasi\":66,\"jumlah_organisasi\":18,\"bidang_minat_dominan\":\"Kewirausahaan\",\"jumlah_kegiatan\":14,\"tingkat_keaktifan_pct\":75.35,\"temuan_lapangan\":\"Program inkubasi UMKM pemuda terbukti meningkatkan keterlibatan pemuda produktif.\",\"rekomendasi_kebijakan\":\"Lanjutkan ekspansi pasar produk pemuda ke tingkat regional Jawa Barat.\",\"catatan\":\"Hasil evaluasi akhir tahun sangat memuaskan.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2025-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(62,'monevList','MNV-2025-S2-02',16,1,0,'{\"id_monev\":\"MNV-2025-S2-02\",\"periode\":\"2025-S2\",\"tahun\":2025,\"semester\":\"Semester 2\",\"kecamatan\":\"Kesambi\",\"jumlah_pemuda_terdata\":930,\"jumlah_pemuda_aktif\":740,\"jumlah_pemuda_berprestasi\":88,\"jumlah_organisasi\":26,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":18,\"tingkat_keaktifan_pct\":79.57,\"temuan_lapangan\":\"Prestasi cabor bulu tangkis, taekwondo, dan atletik mencatat capaian medali tertinggi.\",\"rekomendasi_kebijakan\":\"Pertahankan sistem insentif pembina klub dan pelatih cabor unggulan.\",\"catatan\":\"Indikator keaktifan mendekati 80%.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2025-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(63,'monevList','MNV-2025-S2-03',17,1,0,'{\"id_monev\":\"MNV-2025-S2-03\",\"periode\":\"2025-S2\",\"tahun\":2025,\"semester\":\"Semester 2\",\"kecamatan\":\"Lemahwungkuk\",\"jumlah_pemuda_terdata\":615,\"jumlah_pemuda_aktif\":395,\"jumlah_pemuda_berprestasi\":45,\"jumlah_organisasi\":15,\"bidang_minat_dominan\":\"Seni & Budaya\",\"jumlah_kegiatan\":11,\"tingkat_keaktifan_pct\":64.23,\"temuan_lapangan\":\"Kolaborasi sanggar seni dan pariwisata keraton menarik minat pemuda usia 16-24 tahun.\",\"rekomendasi_kebijakan\":\"Perluas pelatihan digital content creator untuk promosi seni budaya Cirebon.\",\"catatan\":\"Peningkatan berkelanjutan selama 4 semester berturut-turut.\",\"petugas_monev\":\"Bambang Sugiarto, S.IP\",\"created_at\":\"2025-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(64,'monevList','MNV-2025-S2-04',18,1,0,'{\"id_monev\":\"MNV-2025-S2-04\",\"periode\":\"2025-S2\",\"tahun\":2025,\"semester\":\"Semester 2\",\"kecamatan\":\"Harjamukti\",\"jumlah_pemuda_terdata\":1120,\"jumlah_pemuda_aktif\":810,\"jumlah_pemuda_berprestasi\":79,\"jumlah_organisasi\":28,\"bidang_minat_dominan\":\"Olahraga\",\"jumlah_kegiatan\":17,\"tingkat_keaktifan_pct\":72.32,\"temuan_lapangan\":\"Komunitas olahraga jalanan, senam, dan futsal rutin menggelar kompetisi swadaya.\",\"rekomendasi_kebijakan\":\"Dukungan fasilitas penerangan lapangan olahraga malam di tingkat RW.\",\"catatan\":\"Total pemuda aktif menembus 800 orang.\",\"petugas_monev\":\"Ahmad Fauzi, S.Pd\",\"created_at\":\"2025-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(65,'monevList','MNV-2025-S2-05',19,1,0,'{\"id_monev\":\"MNV-2025-S2-05\",\"periode\":\"2025-S2\",\"tahun\":2025,\"semester\":\"Semester 2\",\"kecamatan\":\"Pekalipan\",\"jumlah_pemuda_terdata\":485,\"jumlah_pemuda_aktif\":325,\"jumlah_pemuda_berprestasi\":33,\"jumlah_organisasi\":13,\"bidang_minat_dominan\":\"Sosial & Relawan\",\"jumlah_kegiatan\":9,\"tingkat_keaktifan_pct\":67.01,\"temuan_lapangan\":\"Soliditas organisasi Karang Taruna dan kepemudaan masjid menunjukkan tren sangat positif.\",\"rekomendasi_kebijakan\":\"Tingkatkan alokasi stimulan kegiatan kreatif pemuda kelurahan.\",\"catatan\":\"Keaktifan mencapai 67.01%.\",\"petugas_monev\":\"Rina Marlina, SE\",\"created_at\":\"2025-12-30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(66,'dokumentasiList','DOC-001',0,1,0,'{\"id_dokumentasi\":\"DOC-001\",\"id_kegiatan\":\"KGT-001\",\"nama_kegiatan_ref\":\"Pelatihan Kewirausahaan Pemuda Kota Cirebon 2025\",\"tipe_file\":\"image/jpeg\",\"nama_file\":\"foto_pelatihan_wirausaha_cirebon.jpg\",\"path_file\":\"https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80\",\"ukuran_kb\":485,\"caption\":\"Sesi mentoring business plan kelompok pemuda wirausaha di Gedung Pemuda Cirebon\",\"kategori\":\"Kegiatan Pemuda\",\"uploaded_by\":\"admin_dispora\",\"uploaded_at\":\"2025-03-07 16:30\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(67,'dokumentasiList','DOC-002',1,1,0,'{\"id_dokumentasi\":\"DOC-002\",\"id_kegiatan\":\"KGT-002\",\"nama_kegiatan_ref\":\"Pekan Olahraga Pelajar Kota Cirebon (POPKOT) 2025\",\"tipe_file\":\"image/jpeg\",\"nama_file\":\"upacara_pembukaan_popkot_bima.jpg\",\"path_file\":\"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop&q=80\",\"ukuran_kb\":620,\"caption\":\"Defile atlet kontingen kecamatan pada Pembukaan POPKOT di Stadion Utama Bima\",\"kategori\":\"Kejuaraan Olahraga\",\"uploaded_by\":\"admin_dispora\",\"uploaded_at\":\"2025-04-14 10:15\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(68,'dokumentasiList','DOC-003',2,1,0,'{\"id_dokumentasi\":\"DOC-003\",\"id_kegiatan\":\"KGT-003\",\"nama_kegiatan_ref\":\"Kemah Bakti Pemuda & Dialog Kepemimpinan Pesisir\",\"tipe_file\":\"image/jpeg\",\"nama_file\":\"aksi_bersih_pantai_lemahwungkuk.jpg\",\"path_file\":\"https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&auto=format&fit=crop&q=80\",\"ukuran_kb\":512,\"caption\":\"Aksi relawan pemuda membersihkan sampah pesisir dan penanaman mangrove di pesisir Lemahwungkuk\",\"kategori\":\"Monev Lapangan\",\"uploaded_by\":\"admin_dispora\",\"uploaded_at\":\"2025-05-12 14:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(69,'dokumentasiList','DOC-004',3,1,0,'{\"id_dokumentasi\":\"DOC-004\",\"id_kegiatan\":\"KGT-008\",\"nama_kegiatan_ref\":\"Kejuaraan Taekwondo Antar Pelajar Se-Kota Cirebon 2025\",\"tipe_file\":\"image/jpeg\",\"nama_file\":\"podium_juara_taekwondo.jpg\",\"path_file\":\"https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=800&auto=format&fit=crop&q=80\",\"ukuran_kb\":430,\"caption\":\"Penyerahan medali dan trofi atlet taekwondo berprestasi oleh Kadispora Kota Cirebon\",\"kategori\":\"Penyerahan Penghargaan\",\"uploaded_by\":\"admin_dispora\",\"uploaded_at\":\"2025-10-20 17:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(70,'laporanList','LAP-2025-01',0,1,0,'{\"id_laporan\":\"LAP-2025-01\",\"nomor_surat\":\"426/089/DISPORA-MONEV/2025\",\"judul_laporan\":\"Laporan Monitoring & Evaluasi Perkembangan Kepemudaan Semester I Tahun 2025\",\"jenis_laporan\":\"Monev Semesteran\",\"periode\":\"2025-S1\",\"tahun\":2025,\"kecamatan\":\"Semua Kecamatan\",\"dibuat_oleh\":\"Bambang Sugiarto, S.IP (Admin Monev)\",\"tanggal_generate\":\"2025-07-05\",\"status\":\"Final\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(71,'laporanList','LAP-2025-02',1,1,0,'{\"id_laporan\":\"LAP-2025-02\",\"nomor_surat\":\"426/142/DISPORA-STAT/2025\",\"judul_laporan\":\"Buku Statistik Tahunan Kepemudaan & Keolahragaan Kota Cirebon 2025\",\"jenis_laporan\":\"Statistik Tahunan\",\"periode\":\"2025-S2\",\"tahun\":2025,\"kecamatan\":\"Semua Kecamatan\",\"dibuat_oleh\":\"Rina Marlina, SE (Kabid Pemuda)\",\"tanggal_generate\":\"2025-12-31\",\"status\":\"Final\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(72,'laporanList','LAP-2025-03',2,1,0,'{\"id_laporan\":\"LAP-2025-03\",\"nomor_surat\":\"426/160/DISPORA-WIL/2025\",\"judul_laporan\":\"Analisis Komparatif Indeks Partisipasi & Keaktifan Pemuda Antar Kecamatan 2025\",\"jenis_laporan\":\"Rekapitulasi Wilayah\",\"periode\":\"2025-S2\",\"tahun\":2025,\"kecamatan\":\"Semua Kecamatan\",\"dibuat_oleh\":\"Tim Analis Data DISPORA\",\"tanggal_generate\":\"2025-12-28\",\"status\":\"Diverifikasi\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(73,'logList','LOG-001',0,1,0,'{\"id_log\":\"LOG-001\",\"id_admin\":\"ADM-001\",\"nama_admin\":\"Bambang Sugiarto, S.IP\",\"role\":\"admin\",\"aktivitas\":\"LOGIN\",\"tabel_target\":\"tbl_admin\",\"id_target\":\"ADM-001\",\"deskripsi\":\"Pengguna berhasil login ke sistem monitoring DISPORA\",\"waktu\":\"2025-12-30 08:00:12\",\"ip_address\":\"192.168.10.15\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(74,'logList','LOG-002',1,1,0,'{\"id_log\":\"LOG-002\",\"id_admin\":\"ADM-001\",\"nama_admin\":\"Bambang Sugiarto, S.IP\",\"role\":\"admin\",\"aktivitas\":\"INSERT\",\"tabel_target\":\"tbl_monev\",\"id_target\":\"MNV-2025-S2-04\",\"deskripsi\":\"Menambahkan data Monev Kecamatan Harjamukti periode 2025-S2\",\"waktu\":\"2025-12-30 09:14:22\",\"ip_address\":\"192.168.10.15\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(75,'logList','LOG-003',2,1,0,'{\"id_log\":\"LOG-003\",\"id_admin\":\"USR-002\",\"nama_admin\":\"Drs. H. Sutisna, M.Pd (Kadispora)\",\"role\":\"pimpinan\",\"aktivitas\":\"GENERATE_REPORT\",\"tabel_target\":\"tbl_laporan\",\"id_target\":\"LAP-2025-02\",\"deskripsi\":\"Melihat ringkasan eksekutif dan mengekspor Laporan Statistik 2025\",\"waktu\":\"2025-12-31 10:30:45\",\"ip_address\":\"192.168.10.5\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(76,'logList','LOG-004',3,1,0,'{\"id_log\":\"LOG-004\",\"id_admin\":\"ADM-001\",\"nama_admin\":\"Bambang Sugiarto, S.IP\",\"role\":\"admin\",\"aktivitas\":\"UPDATE\",\"tabel_target\":\"tbl_prestasi\",\"id_target\":\"PRS-001\",\"deskripsi\":\"Memperbarui rincian rekor prestasi atletik Harjamukti tingkat provinsi\",\"waktu\":\"2025-12-31 11:20:00\",\"ip_address\":\"192.168.10.15\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(77,'thresholds','row-0',0,0,0,'{\"keaktifanTinggi\":70,\"keaktifanSedang\":55,\"partisipasiTinggi\":75,\"partisipasiSedang\":60}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(78,'suratMasukList','SM-2026-001',0,1,0,'{\"id_surat\":\"SM-2026-001\",\"nomor_surat\":\"005/214/Dispora-Jbr/2026\",\"tanggal_surat\":\"2026-01-15\",\"tanggal_terima\":\"2026-01-18\",\"pengirim\":\"Dinas Pemuda dan Olahraga Provinsi Jawa Barat\",\"perihal\":\"Undangan Rapat Koordinasi Teknis POPDA XIV Jawa Barat 2026\",\"sifat_surat\":\"Penting\",\"tujuan_disposisi\":\"Kepala Dinas / Bidang Keolahragaan\",\"status\":\"Didisposisi\",\"file_surat\":\"surat_rakor_popda_2026.pdf\",\"keterangan\":\"Diagendakan untuk dihadiri oleh Kepala Bidang Keolahragaan beserta staf.\",\"created_at\":\"2026-01-18 09:30:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(79,'suratMasukList','SM-2026-002',1,1,0,'{\"id_surat\":\"SM-2026-002\",\"nomor_surat\":\"B-120/Kemenpora/D.II-1/01/2026\",\"tanggal_surat\":\"2026-01-20\",\"tanggal_terima\":\"2026-01-22\",\"pengirim\":\"Deputi Pemberdayaan Pemuda Kemenpora RI\",\"perihal\":\"Sosialisasi Program Bantuan Inkubator Wirausaha Muda Kota Cirebon\",\"sifat_surat\":\"Segera\",\"tujuan_disposisi\":\"Bidang Kepemudaan\",\"status\":\"Diproses\",\"file_surat\":\"sosialisasi_kemenpora_wirausaha.pdf\",\"keterangan\":\"Tindak lanjut koordinasi dengan komunitas pemuda binaan DISPORA.\",\"created_at\":\"2026-01-22 10:15:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(80,'suratMasukList','SM-2026-003',2,1,0,'{\"id_surat\":\"SM-2026-003\",\"nomor_surat\":\"042/KONI-CRB/II/2026\",\"tanggal_surat\":\"2026-02-02\",\"tanggal_terima\":\"2026-02-03\",\"pengirim\":\"KONI Kota Cirebon\",\"perihal\":\"Pengajuan Rekomendasi Penggunaan GOR Bima untuk Pelatda Atletik\",\"sifat_surat\":\"Biasa\",\"tujuan_disposisi\":\"Unit Pelaksana\",\"status\":\"Selesai\",\"file_surat\":\"rekomendasi_koni_bima.pdf\",\"keterangan\":\"Telah diverifikasi dan dijadwalkan oleh Unit Pelaksana.\",\"created_at\":\"2026-02-03 11:00:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(81,'suratMasukList','SM-2026-004',3,1,0,'{\"id_surat\":\"SM-2026-004\",\"nomor_surat\":\"089/KNPI-CRB/II/2026\",\"tanggal_surat\":\"2026-02-10\",\"tanggal_terima\":\"2026-02-12\",\"pengirim\":\"DPD KNPI Kota Cirebon\",\"perihal\":\"Permohonan Narasumber Dialog Kepemudaan Kebangsaan\",\"sifat_surat\":\"Penting\",\"tujuan_disposisi\":\"Sekretaris Dinas / Seksi Kepemudaan\",\"status\":\"Didisposisi\",\"file_surat\":\"permohonan_narasumber_knpi.pdf\",\"keterangan\":\"Disposisi narasumber disetujui.\",\"created_at\":\"2026-02-12 13:20:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(82,'suratKeluarList','SK-2026-001',0,1,0,'{\"id_surat\":\"SK-2026-001\",\"nomor_surat\":\"005/112-Sekret/DISPORA/2026\",\"tanggal\":\"2026-01-19\",\"tujuan\":\"Ketua Umum Pengcab Cabor se-Kota Cirebon\",\"perihal\":\"Rapat Persiapan Seleksi Atlet Daerah Popda Jabar 2026\",\"penanggung_jawab\":\"Kepala Bidang Keolahragaan\",\"status\":\"Terkirim\",\"file_surat\":\"undangan_pengcab_popda.pdf\",\"keterangan\":\"Telah terkirim via kurir resmi dan WhatsApp blast organisasi.\",\"created_at\":\"2026-01-19 14:00:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(83,'suratKeluarList','SK-2026-002',1,1,0,'{\"id_surat\":\"SK-2026-002\",\"nomor_surat\":\"426/189-Dispora/2026\",\"tanggal\":\"2026-01-25\",\"tujuan\":\"Kepala Bapelitbangda Kota Cirebon\",\"perihal\":\"Penyampaian Rencana Kerja Anggaran (RKA) DISPORA TA 2026\",\"penanggung_jawab\":\"Kasubag Program & Keuangan\",\"status\":\"Terkirim\",\"file_surat\":\"pengantar_rka_2026.pdf\",\"keterangan\":\"Telah diterima oleh loket persuratan Bapelitbangda.\",\"created_at\":\"2026-01-25 10:45:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(84,'suratKeluarList','SK-2026-003',2,1,0,'{\"id_surat\":\"SK-2026-003\",\"nomor_surat\":\"028/220-Sekret/DISPORA/2026\",\"tanggal\":\"2026-02-08\",\"tujuan\":\"BPKPD Kota Cirebon\",\"perihal\":\"Laporan Hasil Inventarisasi BMD DISPORA Semester II 2025\",\"penanggung_jawab\":\"Pengurus Barang DISPORA\",\"status\":\"Persetujuan\",\"file_surat\":\"laporan_bmd_semester_ii.pdf\",\"keterangan\":\"Menunggu tanda tangan pengesahan Kepala Dinas.\",\"created_at\":\"2026-02-08 09:15:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(85,'disposisiList','DSP-2026-001',0,1,0,'{\"id_disposisi\":\"DSP-2026-001\",\"id_surat\":\"SM-2026-001\",\"nomor_surat_ref\":\"005/214/Dispora-Jbr/2026\",\"perihal_ref\":\"Undangan Rapat Koordinasi Teknis POPDA XIV Jawa Barat 2026\",\"dari\":\"Kepala Dinas\",\"ditujukan_kepada\":\"Kabid Keolahragaan & Tim Pendamping\",\"instruksi\":\"Hadiri rakor teknis, siapkan rekap atlet potensi peraih medali, laporkan hasil.\",\"tanggal_disposisi\":\"2026-01-18\",\"deadline\":\"2026-01-25\",\"status\":\"Selesai\",\"catatan\":\"Telah dihadiri pada 24 Jan 2026 di Bandung. Laporan hasil telah diterima.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(86,'disposisiList','DSP-2026-002',1,1,0,'{\"id_disposisi\":\"DSP-2026-002\",\"id_surat\":\"SM-2026-002\",\"nomor_surat_ref\":\"B-120/Kemenpora/D.II-1/01/2026\",\"perihal_ref\":\"Sosialisasi Program Bantuan Inkubator Wirausaha Muda\",\"dari\":\"Kepala Dinas\",\"ditujukan_kepada\":\"Kabid Kepemudaan / Kasi Kewirausahaan\",\"instruksi\":\"Petakan 50 wirausaha muda produktif dari 5 kecamatan untuk diikutsertakan.\",\"tanggal_disposisi\":\"2026-01-22\",\"deadline\":\"2026-02-15\",\"status\":\"Diproses\",\"catatan\":\"Dalam proses kurasi berkas pemohon wirausaha muda.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(87,'disposisiList','DSP-2026-003',2,1,0,'{\"id_disposisi\":\"DSP-2026-003\",\"id_surat\":\"SM-2026-004\",\"nomor_surat_ref\":\"089/KNPI-CRB/II/2026\",\"perihal_ref\":\"Permohonan Narasumber Dialog Kepemudaan Kebangsaan\",\"dari\":\"Sekretaris Dinas\",\"ditujukan_kepada\":\"Kasubag Umum & Kepegawaian\",\"instruksi\":\"Terbitkan Surat Perintah Tugas untuk Sekretaris Dinas sebagai narasumber.\",\"tanggal_disposisi\":\"2026-02-12\",\"deadline\":\"2026-02-18\",\"status\":\"Belum ditindaklanjuti\",\"catatan\":\"Menunggu konfirmasi final rundown dari panitia KNPI.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(88,'agendaAdministrasiList','AGD-2026-001',0,1,0,'{\"id_agenda\":\"AGD-2026-001\",\"nama_agenda\":\"Rapat Staf Koordinasi Awal Tahun DISPORA 2026\",\"jenis_agenda\":\"Rapat Internal\",\"tanggal\":\"2026-01-08\",\"waktu\":\"09.00 - 12.00 WIB\",\"lokasi\":\"Ruang Rapat Utama DISPORA Cirebon\",\"penanggung_jawab\":\"Sekretaris Dinas\",\"status\":\"Selesai\",\"keterangan\":\"Pembahasan target kinerja tahun 2026 dan pembagian penugasan kegiatan.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(89,'agendaAdministrasiList','AGD-2026-002',1,1,0,'{\"id_agenda\":\"AGD-2026-002\",\"nama_agenda\":\"Bimtek Pengelolaan Sarana Prasarana Olahraga Terpadu\",\"jenis_agenda\":\"Bimtek\",\"tanggal\":\"2026-02-20\",\"waktu\":\"08.30 - 15.00 WIB\",\"lokasi\":\"Aula GOR Bima Cirebon\",\"penanggung_jawab\":\"Unit Pelaksana\",\"status\":\"Direncanakan\",\"keterangan\":\"Diikuti seluruh koordinator lapangan sarana olahraga se-Kota Cirebon.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(90,'agendaAdministrasiList','AGD-2026-003',2,1,0,'{\"id_agenda\":\"AGD-2026-003\",\"nama_agenda\":\"Apel Pagi Gabungan & Evaluasi Capaian Renja Triwulan I\",\"jenis_agenda\":\"Upacara / Apel\",\"tanggal\":\"2026-03-02\",\"waktu\":\"07.30 - 08.30 WIB\",\"lokasi\":\"Halaman Kantor DISPORA Kota Cirebon\",\"penanggung_jawab\":\"Subag Kepegawaian\",\"status\":\"Direncanakan\",\"keterangan\":\"Pembina apel: Kepala Dinas.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(91,'dokumenUmumList','DOK-001',0,1,0,'{\"id_dokumen\":\"DOK-001\",\"judul\":\"Renstra DISPORA Kota Cirebon Tahun 2024-2026\",\"kategori\":\"Dokumen Lain\",\"nomor_dokumen\":\"050/118-RENSTRA/2024\",\"tanggal\":\"2024-01-10\",\"file_nama\":\"Renstra_Dispora_Cirebon_2024_2026.pdf\",\"ukuran_kb\":4850,\"uploaded_by\":\"Kasubag Program\",\"keterangan\":\"Dokumen panduan perencanaan strategis dinas 3 tahunan.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(92,'dokumenUmumList','DOK-002',1,1,0,'{\"id_dokumen\":\"DOK-002\",\"judul\":\"Notulen Rapat Koordinasi Evaluasi Keolahragaan Semester II\",\"kategori\":\"Notulen\",\"nomor_dokumen\":\"NOT-042/DISPORA/2025\",\"tanggal\":\"2025-12-28\",\"file_nama\":\"Notulen_Rakor_Keolahragaan_2025.pdf\",\"ukuran_kb\":840,\"uploaded_by\":\"Sekretariat Umum\",\"keterangan\":\"Catatan rekomendasi pembinaan atlet muda berprestasi.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(93,'dokumenUmumList','DOK-003',2,1,0,'{\"id_dokumen\":\"DOK-003\",\"judul\":\"Berita Acara Rekonsiliasi Aset BMD DISPORA 2025\",\"kategori\":\"Berita Acara\",\"nomor_dokumen\":\"BA-028/ASET/DISPORA/2025\",\"tanggal\":\"2025-12-30\",\"file_nama\":\"BA_Rekonsiliasi_BMD_2025.pdf\",\"ukuran_kb\":1220,\"uploaded_by\":\"Pengurus Barang\",\"keterangan\":\"Telah diverifikasi BPKPD Kota Cirebon.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(94,'pegawaiList','PGW-001',0,1,0,'{\"id_pegawai\":\"PGW-001\",\"nip\":\"19681120 199403 1 005\",\"nama\":\"Drs. H. Sutisna, M.Pd\",\"jabatan\":\"Kepala Dinas\",\"unit_kerja\":\"Sekretariat\",\"status_kepegawaian\":\"PNS\",\"tahun_masuk\":1994,\"keterangan\":\"Pembina Utama Muda (IV/c)\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(95,'pegawaiList','PGW-002',1,1,0,'{\"id_pegawai\":\"PGW-002\",\"nip\":\"19750812 199903 1 004\",\"nama\":\"Dr. H. Irawan Wahyono, M.Pd\",\"jabatan\":\"Sekretaris Dinas\",\"unit_kerja\":\"Sekretariat\",\"status_kepegawaian\":\"PNS\",\"tahun_masuk\":1999,\"keterangan\":\"Pembina Tingkat I (IV/b)\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(96,'pegawaiList','PGW-003',2,1,0,'{\"id_pegawai\":\"PGW-003\",\"nip\":\"19790412 200501 1 008\",\"nama\":\"Bambang Sugiarto, S.IP, M.Si\",\"jabatan\":\"Kasubag Umum & Kepegawaian\",\"unit_kerja\":\"Sekretariat\",\"status_kepegawaian\":\"PNS\",\"tahun_masuk\":2005,\"keterangan\":\"Penata Tingkat I (III/d)\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(97,'pegawaiList','PGW-004',3,1,0,'{\"id_pegawai\":\"PGW-004\",\"nip\":\"19820516 200801 2 011\",\"nama\":\"Rina Marlina, SE, M.M\",\"jabatan\":\"Kepala Bidang Kepemudaan\",\"unit_kerja\":\"Bidang Kepemudaan\",\"status_kepegawaian\":\"PNS\",\"tahun_masuk\":2008,\"keterangan\":\"Penata Tingkat I (III/d)\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(98,'pegawaiList','PGW-005',4,1,0,'{\"id_pegawai\":\"PGW-005\",\"nip\":\"19840319 200902 1 003\",\"nama\":\"Ahmad Fauzi, S.Pd\",\"jabatan\":\"Kepala Bidang Keolahragaan\",\"unit_kerja\":\"Bidang Keolahragaan\",\"status_kepegawaian\":\"PNS\",\"tahun_masuk\":2009,\"keterangan\":\"Penata (III/c)\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(99,'pegawaiList','PGW-006',5,1,0,'{\"id_pegawai\":\"PGW-006\",\"nip\":\"19880724 201101 1 007\",\"nama\":\"Dedi Kurniawan, ST\",\"jabatan\":\"Kepala Unit Pelaksana Sarpras Olahraga\",\"unit_kerja\":\"Unit Pelaksana\",\"status_kepegawaian\":\"PNS\",\"tahun_masuk\":2011,\"keterangan\":\"Penata (III/c)\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(100,'pegawaiList','PGW-007',6,1,0,'{\"id_pegawai\":\"PGW-007\",\"nip\":\"19951014 202321 1 002\",\"nama\":\"Faisal Ramdhan, S.Or\",\"jabatan\":\"Analis Olahraga & Prestasi\",\"unit_kerja\":\"Bidang Keolahragaan\",\"status_kepegawaian\":\"PPPK\",\"tahun_masuk\":2023,\"keterangan\":\"Ahli Pertama\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(101,'pegawaiList','PGW-008',7,1,0,'{\"id_pegawai\":\"PGW-008\",\"nip\":\"19960822 202421 2 005\",\"nama\":\"Siti Rahmawati, S.Sos\",\"jabatan\":\"Pranata Kepemudaan & Kemitraan\",\"unit_kerja\":\"Bidang Kepemudaan\",\"status_kepegawaian\":\"PPPK\",\"tahun_masuk\":2024,\"keterangan\":\"Ahli Pertama\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(102,'pegawaiList','PGW-009',8,1,0,'{\"id_pegawai\":\"PGW-009\",\"nip\":\"-\",\"nama\":\"Rizki Maulana, A.Md\",\"jabatan\":\"Teknisi Lapangan & Pemeliharaan Sarana\",\"unit_kerja\":\"Unit Pelaksana\",\"status_kepegawaian\":\"Non-ASN\",\"tahun_masuk\":2022,\"keterangan\":\"Tenaga Harian Lepas Operasional Bima\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(103,'cutiList','CUT-2026-001',0,1,0,'{\"id_cuti\":\"CUT-2026-001\",\"id_pegawai\":\"PGW-007\",\"nama_pegawai\":\"Faisal Ramdhan, S.Or\",\"jenis\":\"Cuti Tahunan\",\"tanggal_mulai\":\"2026-02-16\",\"tanggal_selesai\":\"2026-02-18\",\"lama_hari\":3,\"alasan\":\"Keperluan keluarga di luar kota\",\"status\":\"Disetujui\",\"verified_by\":\"Sekretaris Dinas\",\"verified_at\":\"2026-02-12 11:20:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(104,'cutiList','CUT-2026-002',1,1,0,'{\"id_cuti\":\"CUT-2026-002\",\"id_pegawai\":\"PGW-008\",\"nama_pegawai\":\"Siti Rahmawati, S.Sos\",\"jenis\":\"Cuti Sakit\",\"tanggal_mulai\":\"2026-02-23\",\"tanggal_selesai\":\"2026-02-24\",\"lama_hari\":2,\"alasan\":\"Rawat jalan dokter (surat keterangan dokter terlampir)\",\"status\":\"Disetujui\",\"file_pendukung\":\"surat_dokter_rahma.pdf\",\"verified_by\":\"Kasubag Kepegawaian\",\"verified_at\":\"2026-02-23 08:30:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(105,'suratTugasList','ST-2026-001',0,1,0,'{\"id_surat_tugas\":\"ST-2026-001\",\"nomor_surat\":\"800/012-ST/DISPORA/2026\",\"tanggal\":\"2026-01-23\",\"tanggal_mulai\":\"2026-01-23\",\"tanggal_selesai\":\"2026-01-25\",\"pegawai_ids\":[\"PGW-005\",\"PGW-007\"],\"nama_pegawai_list\":[\"Ahmad Fauzi, S.Pd\",\"Faisal Ramdhan, S.Or\"],\"pegawai_ditugaskan\":[\"Ahmad Fauzi, S.Pd\",\"Faisal Ramdhan, S.Or\"],\"tujuan\":\"Dinas Pemuda dan Olahraga Provinsi Jawa Barat, Bandung\",\"kegiatan\":\"Menghadiri Rapat Koordinasi Teknis Popda XIV Jawa Barat 2026\",\"maksud_tugas\":\"Menghadiri Rapat Koordinasi Teknis Popda XIV Jawa Barat 2026\",\"lokasi\":\"Gedung Sate / Dispora Jabar\",\"anggaran_pembebanan\":\"DPA-SKPD Dispora Kota Cirebon TA 2026\",\"status\":\"Selesai\",\"file_surat\":\"surat_tugas_popda.pdf\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(106,'suratTugasList','ST-2026-002',1,1,0,'{\"id_surat_tugas\":\"ST-2026-002\",\"nomor_surat\":\"800/035-ST/DISPORA/2026\",\"tanggal\":\"2026-02-14\",\"tanggal_mulai\":\"2026-02-14\",\"tanggal_selesai\":\"2026-02-16\",\"pegawai_ids\":[\"PGW-004\",\"PGW-008\"],\"nama_pegawai_list\":[\"Rina Marlina, SE, M.M\",\"Siti Rahmawati, S.Sos\"],\"pegawai_ditugaskan\":[\"Rina Marlina, SE, M.M\",\"Siti Rahmawati, S.Sos\"],\"tujuan\":\"Sentra Pemuda Kewirausahaan Lemahwungkuk & Harjamukti\",\"kegiatan\":\"Monitoring Lapangan Perkembangan Kelompok Wirausaha Pemuda Pesisir\",\"maksud_tugas\":\"Monitoring Lapangan Perkembangan Kelompok Wirausaha Pemuda Pesisir\",\"lokasi\":\"Kecamatan Lemahwungkuk dan Harjamukti\",\"anggaran_pembebanan\":\"APBD Kota Cirebon\",\"status\":\"Berjalan\",\"file_surat\":\"surat_tugas_monev_pemuda.pdf\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(107,'pelatihanList','PLT-001',0,1,0,'{\"id_pelatihan\":\"PLT-001\",\"nama_pelatihan\":\"Pelatihan Manajemen Fasilitas dan Keselamatan Sarana Olahraga Modern\",\"id_pegawai\":\"PGW-006\",\"nama_pegawai\":\"Dedi Kurniawan, ST\",\"tanggal\":\"2025-11-12\",\"tanggal_mulai\":\"2025-11-12\",\"tanggal_selesai\":\"2025-11-15\",\"jumlah_jam_jp\":32,\"nomor_sertifikat\":\"SERT/KMP/2025/1102\",\"penyelenggara\":\"Kemenpora RI & PSSI Jabar\",\"hasil\":\"Lulus dengan predikat Sangat Baik (Sertifikasi Manajemen Stadion Madya)\",\"sertifikat_url\":\"sertifikat_manajemen_stadion.pdf\",\"keterangan\":\"Diterapkan untuk SOP pemeliharaan Stadion dan GOR Bima.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(108,'pelatihanList','PLT-002',1,1,0,'{\"id_pelatihan\":\"PLT-002\",\"nama_pelatihan\":\"Bimtek Pengelolaan Keuangan Daerah & SIPD RI\",\"id_pegawai\":\"PGW-003\",\"nama_pegawai\":\"Bambang Sugiarto, S.IP, M.Si\",\"tanggal\":\"2025-10-05\",\"tanggal_mulai\":\"2025-10-05\",\"tanggal_selesai\":\"2025-10-07\",\"jumlah_jam_jp\":24,\"nomor_sertifikat\":\"BPKPD/BMT/2025/084\",\"penyelenggara\":\"BPKPD Kota Cirebon\",\"hasil\":\"Selesai & Kompeten\",\"sertifikat_url\":\"sertifikat_sipd_2025.pdf\",\"keterangan\":\"Mendukung integrasi pelaporan keuangan DISPORA.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(109,'bmdList','BMD-001',0,1,0,'{\"id_bmd\":\"BMD-001\",\"kode_barang\":\"02.06.01.04.002\",\"nama_barang\":\"Bus Sedang Kontingen Atlet DISPORA (29 Kursi)\",\"kategori\":\"Kendaraan Dinas\",\"merk_tipe\":\"Mitsubishi Fuso FE 71 Bus\",\"tahun_perolehan\":2021,\"nilai_perolehan\":680000000,\"lokasi\":\"Garasi Pool Kendaraan DISPORA / Bima\",\"penanggung_jawab\":\"Dedi Kurniawan, ST (Unit Pelaksana)\",\"kondisi\":\"Baik\",\"status\":\"Digunakan\",\"keterangan\":\"Digunakan untuk mobilisasi atlet Popda dan Kejurda Kota Cirebon.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(110,'bmdList','BMD-002',1,1,0,'{\"id_bmd\":\"BMD-002\",\"kode_barang\":\"01.01.11.02.001\",\"nama_barang\":\"Gedung Olahraga (GOR) Bima Kota Cirebon\",\"kategori\":\"Gedung & Bangunan\",\"merk_tipe\":\"Konstruksi Beton Bertulang & Baja Ringan\",\"tahun_perolehan\":2012,\"nilai_perolehan\":8500000000,\"lokasi\":\"Kompleks Olahraga Bima, Kec. Kesambi\",\"penanggung_jawab\":\"Unit Pelaksana Sarpras Olahraga\",\"kondisi\":\"Baik\",\"status\":\"Digunakan\",\"keterangan\":\"Kapasitas 2.500 penonton, dilengkapi lampu standar kejurda.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(111,'bmdList','BMD-003',2,1,0,'{\"id_bmd\":\"BMD-003\",\"kode_barang\":\"01.01.11.02.002\",\"nama_barang\":\"Stadion Utama Madya Bima\",\"kategori\":\"Gedung & Bangunan\",\"merk_tipe\":\"Tribun Tertutup & Terbuka Kapasitas 15.000\",\"tahun_perolehan\":2014,\"nilai_perolehan\":14200000000,\"lokasi\":\"Kompleks Olahraga Bima, Kec. Kesambi\",\"penanggung_jawab\":\"Unit Pelaksana Sarpras Olahraga\",\"kondisi\":\"Cukup\",\"status\":\"Digunakan\",\"keterangan\":\"Rumput lapangan dalam pemeliharaan berkala.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(112,'bmdList','BMD-004',3,1,0,'{\"id_bmd\":\"BMD-004\",\"kode_barang\":\"02.06.02.01.015\",\"nama_barang\":\"Set Digital Scoring Board LED Multi-Cabor\",\"kategori\":\"Peralatan & Mesin\",\"merk_tipe\":\"ScoreMaster Pro LED 3x2 M\",\"tahun_perolehan\":2022,\"nilai_perolehan\":145000000,\"lokasi\":\"GOR Bima Indoor\",\"penanggung_jawab\":\"Teknisi Sarpras Bima\",\"kondisi\":\"Baik\",\"status\":\"Digunakan\",\"keterangan\":\"Dapat digunakan untuk Basket, Futsal, Voli, dan Bulutangkis.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(113,'bmdList','BMD-005',4,1,0,'{\"id_bmd\":\"BMD-005\",\"kode_barang\":\"02.08.01.01.008\",\"nama_barang\":\"Server Database Sistem Informasi DISPORA & UPS 5kVA\",\"kategori\":\"Elektronik & TI\",\"merk_tipe\":\"Dell PowerEdge T350 Xeon 16GB SSD\",\"tahun_perolehan\":2023,\"nilai_perolehan\":58000000,\"lokasi\":\"Ruang Data Server DISPORA Lt. 2\",\"penanggung_jawab\":\"Pranata Komputer / Tim IT\",\"kondisi\":\"Baik\",\"status\":\"Digunakan\",\"keterangan\":\"Hosting lokal basis data internal SIMAP DISPORA.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(114,'bmdList','BMD-006',5,1,0,'{\"id_bmd\":\"BMD-006\",\"kode_barang\":\"02.06.01.04.019\",\"nama_barang\":\"Mesin Pemotong Rumput Dorong Stadion\",\"kategori\":\"Peralatan & Mesin\",\"merk_tipe\":\"Honda HRJ 216 4-Stroke\",\"tahun_perolehan\":2020,\"nilai_perolehan\":18500000,\"lokasi\":\"Gudang Workshop Stadion Bima\",\"penanggung_jawab\":\"Koordinator Lapangan\",\"kondisi\":\"Rusak Ringan\",\"status\":\"Tidak digunakan\",\"keterangan\":\"Perlu penggantian pisau pemotong dan servis karburator.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(115,'mutasiBMDList','MUT-2026-001',0,1,0,'{\"id_mutasi\":\"MUT-2026-001\",\"id_bmd\":\"BMD-004\",\"nama_barang\":\"Set Digital Scoring Board LED Multi-Cabor\",\"jenis_mutasi\":\"Pemindahan\",\"lokasi_lama\":\"Gudang Inventaris Kantor DISPORA\",\"lokasi_baru\":\"GOR Bima Indoor Kesambi\",\"pj_lama\":\"Kasubag Umum & Kepegawaian\",\"pj_baru\":\"Kepala Unit Pelaksana Bima\",\"tanggal\":\"2026-01-10\",\"keterangan\":\"Dipindahkan untuk mendukung turnamen kejuaraan antar pelajar Cirebon.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(116,'pemeliharaanBMDList','PMH-2026-001',0,1,0,'{\"id_pemeliharaan\":\"PMH-2026-001\",\"id_bmd\":\"BMD-001\",\"nama_barang\":\"Bus Sedang Kontingen Atlet DISPORA (29 Kursi)\",\"jenis_pemeliharaan\":\"Servis Berkala, Penggantian Oli & Uji KIR Kendaraan\",\"tanggal\":\"2026-01-20\",\"pelaksana\":\"Bengkel Resmi Mitsubishi Cirebon & Dishub\",\"biaya\":4800000,\"status\":\"Selesai\",\"hasil\":\"KIR lulus dan bus prima untuk mengantar kontingen Jawa Barat.\",\"dokumentasi\":\"kwitansi_servis_bus_2026.jpg\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(117,'pemeliharaanBMDList','PMH-2026-002',1,1,0,'{\"id_pemeliharaan\":\"PMH-2026-002\",\"id_bmd\":\"BMD-006\",\"nama_barang\":\"Mesin Pemotong Rumput Dorong Stadion\",\"jenis_pemeliharaan\":\"Servis karburator dan pengasahan set pisau baja\",\"tanggal\":\"2026-02-10\",\"pelaksana\":\"CV Mekar Teknik Cirebon\",\"biaya\":750000,\"status\":\"Dikerjakan\",\"hasil\":\"Sedang dalam pengerjaan teknisi bengkel.\",\"dokumentasi\":\"spk_perbaikan_mesin_rumput.jpg\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(118,'inventarisasiBMDList','INV-2025-001',0,1,0,'{\"id_inventaris\":\"INV-2025-001\",\"id_bmd\":\"BMD-002\",\"nama_barang\":\"Gedung Olahraga (GOR) Bima Kota Cirebon\",\"tanggal_pemeriksaan\":\"2025-12-22\",\"petugas\":\"Tim Sensus Aset BPKPD & DISPORA Cirebon\",\"kondisi_aktual\":\"Baik\",\"hasil_pemeriksaan\":\"Fisik gedung, kelistrikan, dan tribun dalam kondisi terawat sesuai KIB C.\",\"keterangan\":\"Telah terverifikasi kode barcode QR aset daerah.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(119,'inventarisasiBMDList','INV-2025-002',1,1,0,'{\"id_inventaris\":\"INV-2025-002\",\"id_bmd\":\"BMD-005\",\"nama_barang\":\"Server Database Sistem Informasi DISPORA & UPS 5kVA\",\"tanggal_pemeriksaan\":\"2025-12-23\",\"petugas\":\"Pranata Komputer & Kasubag Umum\",\"kondisi_aktual\":\"Baik\",\"hasil_pemeriksaan\":\"Uptime 99.8%, baterai UPS sehat, suhu ruangan server terjaga.\",\"keterangan\":\"Sesuai dengan KIB E Aset Tetap Lainnya.\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(120,'programList','PRG-2026-01',0,1,0,'{\"id_program\":\"PRG-2026-01\",\"kode_program\":\"PRG.01\",\"nama_program\":\"Program Pemberdayaan dan Pengembangan Kapasitas Pemuda\",\"tahun\":2026,\"penanggung_jawab\":\"Bidang Kepemudaan\",\"sasaran\":\"Meningkatnya partisipasi aktif, kemandirian wirausaha, dan daya saing pemuda Kota Cirebon\",\"deskripsi\":\"Program terintegrasi untuk mencetak wirausaha muda, pemuda pelopor, dan penguatan organisasi kepemudaan berbasis 5 kecamatan.\",\"indikator\":\"Jumlah pemuda terlatih dan mandiri berwirausaha\",\"target\":500,\"satuan\":\"Pemuda\",\"realisasi\":380,\"anggaran_pagu\":450000000,\"status\":\"Berjalan\",\"kegiatan_ids\":[\"KEG-2025-001\",\"KEG-2025-003\"]}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(121,'programList','PRG-2026-02',1,1,0,'{\"id_program\":\"PRG-2026-02\",\"kode_program\":\"PRG.02\",\"nama_program\":\"Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah\",\"tahun\":2026,\"penanggung_jawab\":\"Bidang Keolahragaan\",\"sasaran\":\"Meningkatnya torehan medali kejuaraan regional (Popda/Kejurda) serta pembinaan atlet usia dini\",\"deskripsi\":\"Program fasilitasi seleksi atlet, pelatda berkelanjutan, kompetisi cabor unggulan, dan standarisasi pelatih.\",\"indikator\":\"Jumlah atlet berprestasi dan cabor terakreditasi\",\"target\":120,\"satuan\":\"Atlet / Medali\",\"realisasi\":94,\"anggaran_pagu\":520000000,\"status\":\"Hampir tercapai\",\"kegiatan_ids\":[\"KEG-2025-002\",\"KEG-2025-004\"]}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(122,'programList','PRG-2026-03',2,1,0,'{\"id_program\":\"PRG-2026-03\",\"kode_program\":\"PRG.03\",\"nama_program\":\"Program Pelayanan Penunjang Administrasi & Kepegawaian Perkantoran\",\"tahun\":2026,\"penanggung_jawab\":\"Sekretariat\",\"sasaran\":\"Terwujudnya tata kelola administrasi surat, kepegawaian, aset BMD, dan keuangan yang transparan dan akuntabel\",\"deskripsi\":\"Mencakup digitalisasi surat, monitoring capaian Renja, pemeliharaan sarpras kantor, dan peningkatan kapasitas SDM ASN.\",\"indikator\":\"Tingkat kepuasan layanan administrasi dan serapan anggaran\",\"target\":95,\"satuan\":\"Persen (%)\",\"realisasi\":88,\"anggaran_pagu\":350000000,\"status\":\"Berjalan\",\"kegiatan_ids\":[]}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(123,'programList','PRG-2026-04',3,1,0,'{\"id_program\":\"PRG-2026-04\",\"kode_program\":\"PRG.04\",\"nama_program\":\"Program Optimalisasi Pengelolaan Sarana Prasarana Olahraga Publik\",\"tahun\":2026,\"penanggung_jawab\":\"Unit Pelaksana\",\"sasaran\":\"Tersedianya sarana olahraga yang representatif, aman, dan mudah diakses masyarakat serta cabang olahraga\",\"deskripsi\":\"Peningkatan utilisasi GOR Bima, Stadion Bima, dan lapangan terbuka dengan penjadwalan digital anti bentrok.\",\"indikator\":\"Tingkat utilisasi sarpras dan kepatuhan jadwal peminjaman\",\"target\":85,\"satuan\":\"Persen (%)\",\"realisasi\":82,\"anggaran_pagu\":280000000,\"status\":\"Hampir tercapai\",\"kegiatan_ids\":[]}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(124,'targetProgramList','TGT-01',0,1,0,'{\"id_target\":\"TGT-01\",\"id_program\":\"PRG-2026-01\",\"nama_program\":\"Program Pemberdayaan dan Pengembangan Kapasitas Pemuda\",\"indikator\":\"Pemuda binaan wirausaha mandiri\",\"target\":500,\"satuan\":\"Pemuda\",\"periode\":\"Tahun 2026\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(125,'targetProgramList','TGT-02',1,1,0,'{\"id_target\":\"TGT-02\",\"id_program\":\"PRG-2026-02\",\"nama_program\":\"Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah\",\"indikator\":\"Atlet berprestasi medali emas/perak di kejuaraan\",\"target\":120,\"satuan\":\"Medali\",\"periode\":\"Tahun 2026\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(126,'anggaranList','ANG-2026-01',0,1,0,'{\"id_anggaran\":\"ANG-2026-01\",\"kode_rekening\":\"5.1.02.01.01.0024\",\"tahun\":2026,\"id_program\":\"PRG-2026-01\",\"nama_program\":\"Program Pemberdayaan dan Pengembangan Kapasitas Pemuda\",\"kegiatan\":\"Pelatihan Kewirausahaan Pemuda Pesisir & Sentra Kreatif\",\"sumber_dana\":\"APBD Kota Cirebon\",\"pagu\":350000000,\"realisasi\":285000000,\"keterangan\":\"Serapan berjalan tahap II termin 1\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(127,'anggaranList','ANG-2026-02',1,1,0,'{\"id_anggaran\":\"ANG-2026-02\",\"kode_rekening\":\"5.1.02.02.01.0018\",\"tahun\":2026,\"id_program\":\"PRG-2026-02\",\"nama_program\":\"Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah\",\"kegiatan\":\"Fasilitasi Kontingen dan Seleksi Atlet Popda XIV Jawa Barat\",\"sumber_dana\":\"Bantuan Keuangan Provinsi\",\"pagu\":780000000,\"realisasi\":650000000,\"keterangan\":\"Pengadaan seragam kontingen, akomodasi, dan honor pelatih\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(128,'anggaranList','ANG-2026-03',2,1,0,'{\"id_anggaran\":\"ANG-2026-03\",\"kode_rekening\":\"5.2.02.05.01.0003\",\"tahun\":2026,\"id_program\":\"PRG-2026-04\",\"nama_program\":\"Program Optimalisasi Pengelolaan Sarana Prasarana Olahraga Publik\",\"kegiatan\":\"Pemeliharaan Rutin Rumput Stadion Bima & Sound System GOR Bima\",\"sumber_dana\":\"APBD Kota Cirebon\",\"pagu\":220000000,\"realisasi\":165000000,\"keterangan\":\"Pekerjaan berkala semester I telah terverifikasi\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(129,'anggaranList','ANG-2026-04',3,1,0,'{\"id_anggaran\":\"ANG-2026-04\",\"kode_rekening\":\"5.1.02.01.01.0001\",\"tahun\":2026,\"id_program\":\"PRG-2026-03\",\"nama_program\":\"Program Pelayanan Penunjang Administrasi & Kepegawaian Perkantoran\",\"kegiatan\":\"Pengadaan ATK, Layanan TI SIMAP, dan Operasional Perkantoran\",\"sumber_dana\":\"APBD Kota Cirebon\",\"pagu\":180000000,\"realisasi\":142000000,\"keterangan\":\"Realisasi operasional dinas berjalan lancar\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(130,'realisasiKeuanganList','RLS-2026-001',0,1,0,'{\"id_realisasi\":\"RLS-2026-001\",\"id_anggaran\":\"ANG-2026-01\",\"nama_program\":\"Program Pemberdayaan dan Pengembangan Kapasitas Pemuda\",\"kegiatan\":\"Pelatihan Kewirausahaan Pemuda Pesisir & Sentra Kreatif\",\"tanggal\":\"2026-01-28\",\"nilai_realisasi\":145000000,\"keterangan\":\"Pencairan tahap I untuk narasumber, modul, dan konsumsi peserta 100 orang.\",\"dokumen\":\"SP2D_0142_BJB_2026.pdf\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(131,'realisasiKeuanganList','RLS-2026-002',1,1,0,'{\"id_realisasi\":\"RLS-2026-002\",\"id_anggaran\":\"ANG-2026-01\",\"nama_program\":\"Program Pemberdayaan dan Pengembangan Kapasitas Pemuda\",\"kegiatan\":\"Pelatihan Kewirausahaan Pemuda Pesisir & Sentra Kreatif\",\"tanggal\":\"2026-02-15\",\"nilai_realisasi\":140000000,\"keterangan\":\"Pencairan tahap II perlengkapan praktek usaha dan starter kit bisnis.\",\"dokumen\":\"SP2D_0219_BJB_2026.pdf\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(132,'realisasiKeuanganList','RLS-2026-003',2,1,0,'{\"id_realisasi\":\"RLS-2026-003\",\"id_anggaran\":\"ANG-2026-02\",\"nama_program\":\"Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah\",\"kegiatan\":\"Fasilitasi Kontingen dan Seleksi Atlet Popda XIV Jawa Barat\",\"tanggal\":\"2026-02-05\",\"nilai_realisasi\":650000000,\"keterangan\":\"Uang saku atlet, pelatih, perlengkapan tanding atletik, basket, silat.\",\"dokumen\":\"SP2D_0188_BJB_2026.pdf\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(133,'realisasiKeuanganList','RLS-2026-004',3,1,0,'{\"id_realisasi\":\"RLS-2026-004\",\"id_anggaran\":\"ANG-2026-03\",\"nama_program\":\"Program Optimalisasi Pengelolaan Sarana Prasarana Olahraga Publik\",\"kegiatan\":\"Pemeliharaan Rutin Rumput Stadion Bima & Sound System GOR Bima\",\"tanggal\":\"2026-02-12\",\"nilai_realisasi\":165000000,\"keterangan\":\"Pembayaran termin pekerjaan pemupukan rumput stadion dan servis lighting GOR.\",\"dokumen\":\"SP2D_0204_BJB_2026.pdf\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(134,'saranaList','SAR-001',0,1,0,'{\"id_sarana\":\"SAR-001\",\"nama_fasilitas\":\"Gedung Olahraga (GOR) Bima Utama\",\"jenis_fasilitas\":\"GOR\",\"tipe\":\"Indoor\",\"lokasi\":\"Kawasan Olahraga Bima, Jl. Brigjen Dharsono By Pass\",\"kecamatan\":\"Kesambi\",\"kapasitas\":2500,\"tarif_per_jam\":150000,\"fasilitas_pendukung\":\"Lantai kayu parquet, scoring board LED, ruang ganti ber-AC, toilet VIP\",\"kondisi\":\"Baik\",\"status\":\"Tersedia\",\"penanggung_jawab\":\"Dedi Kurniawan, ST (Unit Pelaksana)\",\"keterangan\":\"Lantai kayu parquet standar nasional, scoring board digital, ruang ganti ber-AC.\",\"dokumentasi_url\":\"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(135,'saranaList','SAR-002',1,1,0,'{\"id_sarana\":\"SAR-002\",\"nama_fasilitas\":\"Stadion Utama Madya Bima\",\"jenis_fasilitas\":\"Stadion\",\"tipe\":\"Outdoor\",\"lokasi\":\"Kawasan Olahraga Bima, Jl. Brigjen Dharsono By Pass\",\"kecamatan\":\"Kesambi\",\"kapasitas\":15000,\"tarif_per_jam\":300000,\"fasilitas_pendukung\":\"Rumput Zoysia Matrella, lintasan atletik 8 line, tribun barat beratap, lampu sorot\",\"kondisi\":\"Cukup\",\"status\":\"Dalam Pemeliharaan\",\"penanggung_jawab\":\"Dedi Kurniawan, ST (Unit Pelaksana)\",\"keterangan\":\"Lapangan sepak bola ukuran standar FIFA dan lintasan lari sintetis 8 lintasan.\",\"dokumentasi_url\":\"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(136,'saranaList','SAR-003',2,1,0,'{\"id_sarana\":\"SAR-003\",\"nama_fasilitas\":\"Lapangan Tenis Outdoor Kebonbaru\",\"jenis_fasilitas\":\"Lapangan\",\"tipe\":\"Outdoor\",\"lokasi\":\"Jl. Siliwangi No. 12, Kel. Kebonbaru\",\"kecamatan\":\"Kejaksan\",\"kapasitas\":300,\"tarif_per_jam\":50000,\"fasilitas_pendukung\":\"2 line court flexi-pave, penerangan lampu LED malam hari, gazebo istirahat\",\"kondisi\":\"Baik\",\"status\":\"Tersedia\",\"penanggung_jawab\":\"Koordinator Lapangan Kejaksan\",\"keterangan\":\"2 line court flexi-pave, penerangan lampu LED malam hari.\",\"dokumentasi_url\":\"https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&auto=format&fit=crop&q=80\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(137,'saranaList','SAR-004',3,1,0,'{\"id_sarana\":\"SAR-004\",\"nama_fasilitas\":\"Hall Bulutangkis Bima Cirebon\",\"jenis_fasilitas\":\"Ruang Olahraga\",\"tipe\":\"Indoor\",\"lokasi\":\"Kawasan Olahraga Bima Samping GOR Utama\",\"kecamatan\":\"Kesambi\",\"kapasitas\":600,\"tarif_per_jam\":75000,\"fasilitas_pendukung\":\"4 lapangan karpet vinyl PBSI, lampu anti-glare, shower air bersih, kantin\",\"kondisi\":\"Baik\",\"status\":\"Tersedia\",\"penanggung_jawab\":\"Koordinator PBSI / Unit Pelaksana\",\"keterangan\":\"4 lapangan karpet vinyl standar PBSI dengan pencahayaan anti-glare.\",\"dokumentasi_url\":\"https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=80\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(138,'saranaList','SAR-005',4,1,0,'{\"id_sarana\":\"SAR-005\",\"nama_fasilitas\":\"Lapangan Sepak Bola & Atletik Kesambi\",\"jenis_fasilitas\":\"Lapangan\",\"tipe\":\"Outdoor\",\"lokasi\":\"Jl. Drajat, Kel. Drajat\",\"kecamatan\":\"Kesambi\",\"kapasitas\":1200,\"tarif_per_jam\":60000,\"fasilitas_pendukung\":\"Gawang standar, bangku cadangan pemain, toilet umum, pagar keliling\",\"kondisi\":\"Cukup\",\"status\":\"Tersedia\",\"penanggung_jawab\":\"Unit Pelaksana Lapangan Kesambi\",\"keterangan\":\"Digunakan rutin oleh SSB lokal dan kompetisi tingkat kelurahan/kecamatan.\",\"dokumentasi_url\":\"https://images.unsplash.com/photo-1529900245534-47fbf8221565?w=600&auto=format&fit=crop&q=80\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(139,'peminjamanList','PMJ-2026-001',0,1,0,'{\"id_peminjaman\":\"PMJ-2026-001\",\"id_sarana\":\"SAR-001\",\"nama_sarana\":\"Gedung Olahraga (GOR) Bima Utama\",\"nama_pemohon\":\"Hendrik Pratama, S.Pd\",\"instansi_organisasi\":\"Pengcab Perbasi Kota Cirebon\",\"kontak\":\"0812-8877-6655\",\"tanggal\":\"2026-03-14\",\"jam_mulai\":\"08:00\",\"jam_selesai\":\"17:00\",\"keperluan\":\"Kejuaraan Bola Basket Antar Pelajar SMP & SMA Se-Ciayumajakuning 2026\",\"jumlah_peserta\":450,\"biaya_sewa\":1350000,\"id_kegiatan_ref\":\"KEG-2025-002\",\"dokumen_pendukung\":\"proposal_kejurda_basket_2026.pdf\",\"keterangan\":\"Telah diverifikasi sesuai kalender olahraga Perbasi & bebas konflik jadwal.\",\"status\":\"Disetujui\",\"verified_by\":\"Dedi Kurniawan, ST (Ka. Unit Pelaksana)\",\"verified_at\":\"2026-02-18 10:00:00\",\"verification_note\":\"Disetujui. Panitia wajib menjaga kebersihan tribun dan mematuhi batas jam sewa.\",\"created_at\":\"2026-02-15 08:30:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(140,'peminjamanList','PMJ-2026-002',1,1,0,'{\"id_peminjaman\":\"PMJ-2026-002\",\"id_sarana\":\"SAR-004\",\"nama_sarana\":\"Hall Bulutangkis Bima Cirebon\",\"nama_pemohon\":\"Agus Subagja\",\"instansi_organisasi\":\"PB Cirebon Sejahtera Mandiri\",\"kontak\":\"0857-1234-9876\",\"tanggal\":\"2026-03-15\",\"jam_mulai\":\"13:00\",\"jam_selesai\":\"18:00\",\"keperluan\":\"Turnamen Internal Bulutangkis Komunitas Ganda Putra & Campuran\",\"jumlah_peserta\":80,\"biaya_sewa\":375000,\"dokumen_pendukung\":\"surat_permohonan_pb_sejahtera.pdf\",\"keterangan\":\"Memerlukan 4 lapangan karpet.\",\"status\":\"Diverifikasi\",\"verified_by\":\"Bambang Sugiarto, S.IP\",\"verified_at\":\"2026-02-20 14:15:00\",\"verification_note\":\"Dokumen lengkap, menunggu konfirmasi teknis ketersediaan genset backup.\",\"created_at\":\"2026-02-19 11:20:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(141,'peminjamanList','PMJ-2026-003',2,1,0,'{\"id_peminjaman\":\"PMJ-2026-003\",\"id_sarana\":\"SAR-003\",\"nama_sarana\":\"Lapangan Tenis Outdoor Kebonbaru\",\"nama_pemohon\":\"dr. Satria Wibowo\",\"instansi_organisasi\":\"Klub Tenis Bhayangkara Cirebon\",\"kontak\":\"0813-2244-6688\",\"tanggal\":\"2026-03-20\",\"jam_mulai\":\"07:00\",\"jam_selesai\":\"11:00\",\"keperluan\":\"Latihan Bersama Atlet Senior & Seleksi Regu Veteran\",\"jumlah_peserta\":25,\"biaya_sewa\":200000,\"status\":\"Dijadwalkan\",\"verified_by\":\"Dedi Kurniawan, ST\",\"verified_at\":\"2026-02-21 09:00:00\",\"verification_note\":\"Jadwal telah terkunci di kalender lapangan tenis.\",\"created_at\":\"2026-02-20 15:45:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(142,'peminjamanList','PMJ-2026-004',3,1,0,'{\"id_peminjaman\":\"PMJ-2026-004\",\"id_sarana\":\"SAR-001\",\"nama_sarana\":\"Gedung Olahraga (GOR) Bima Utama\",\"nama_pemohon\":\"Lukman Hakim\",\"instansi_organisasi\":\"Asosiasi Futsal Kota (AFK) Cirebon\",\"kontak\":\"0821-4455-6677\",\"tanggal\":\"2026-03-14\",\"jam_mulai\":\"09:00\",\"jam_selesai\":\"14:00\",\"keperluan\":\"Uji Tanding Tim Futsal Pra-Porprov Cirebon vs Indramayu\",\"jumlah_peserta\":60,\"biaya_sewa\":750000,\"status\":\"Ditolak\",\"verified_by\":\"Dedi Kurniawan, ST\",\"verified_at\":\"2026-02-19 16:30:00\",\"verification_note\":\"Jadwal bertabrakan (bentrok) dengan Kejuaraan Bola Basket Perbasi pada tanggal & jam yang sama.\",\"created_at\":\"2026-02-18 14:00:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(143,'peminjamanList','PMJ-2026-005',4,1,0,'{\"id_peminjaman\":\"PMJ-2026-005\",\"id_sarana\":\"SAR-005\",\"nama_sarana\":\"Lapangan Sepak Bola & Atletik Kesambi\",\"nama_pemohon\":\"Wahyu Nugraha, S.Pd\",\"instansi_organisasi\":\"SSB Kesambi Pratama Junior\",\"kontak\":\"0878-9988-7766\",\"tanggal\":\"2026-03-22\",\"jam_mulai\":\"07:30\",\"jam_selesai\":\"11:30\",\"keperluan\":\"Festival Sepak Bola Usia Dini U-12 Cirebon\",\"jumlah_peserta\":180,\"biaya_sewa\":240000,\"status\":\"Diajukan\",\"created_at\":\"2026-02-22 10:10:00\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(144,'pemeliharaanSaranaList','PMS-2026-001',0,1,0,'{\"id_pemeliharaan\":\"PMS-2026-001\",\"id_sarana\":\"SAR-002\",\"nama_sarana\":\"Stadion Utama Madya Bima\",\"jenis_kerusakan\":\"Aerasi dan pembenahan drainase rumput lapangan tengah stadion\",\"jenis_perawatan\":\"Aerasi dan pembenahan drainase rumput lapangan tengah stadion\",\"tanggal_laporan\":\"2026-02-01\",\"tanggal_mulai\":\"2026-02-01\",\"pelaksana\":\"CV Agro Rumput Nusantara\",\"biaya\":18500000,\"catatan\":\"Termasuk penaburan pupuk organik & pasir silika\",\"tindakan\":\"Penaburan pasir silika, pemupukan organik rumput jenis Zoysia Matrella, dan perbaikan sprinkle air otomatis.\",\"status\":\"Diproses\",\"tanggal_selesai\":\"2026-03-10\",\"dokumentasi\":\"pemeliharaan_rumput_bima.jpg\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(145,'pemeliharaanSaranaList','PMS-2026-002',1,1,0,'{\"id_pemeliharaan\":\"PMS-2026-002\",\"id_sarana\":\"SAR-001\",\"nama_sarana\":\"Gedung Olahraga (GOR) Bima Utama\",\"jenis_kerusakan\":\"Penggantian 4 unit lampu sorot LED 400W tribun timur\",\"jenis_perawatan\":\"Penggantian 4 unit lampu sorot LED 400W tribun timur\",\"tanggal_laporan\":\"2026-01-14\",\"tanggal_mulai\":\"2026-01-14\",\"pelaksana\":\"PT Cipta Mandiri Listrik\",\"biaya\":7200000,\"catatan\":\"Penggantian armature & instalasi kabel tahan panas\",\"tindakan\":\"Pemasangan lampu Philips Highbay 400W dan pengecekan MCB panel distribusi.\",\"status\":\"Selesai\",\"tanggal_selesai\":\"2026-01-18\",\"dokumentasi\":\"lampu_gor_bima_selesai.jpg\"}',1,'2026-10-16 02:17:31','2026-10-16 02:17:31');
/*!40000 ALTER TABLE `app_module_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `kecamatans`
--

DROP TABLE IF EXISTS `kecamatans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `kecamatans` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `kode_wilayah` varchar(15) NOT NULL,
  `nama_kecamatan` varchar(60) NOT NULL,
  `luas_wilayah_km2` decimal(8,2) NOT NULL DEFAULT 0.00,
  `jumlah_pemuda_terdata` int(10) unsigned NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `kecamatans_kode_wilayah_unique` (`kode_wilayah`),
  UNIQUE KEY `kecamatans_nama_kecamatan_unique` (`nama_kecamatan`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kecamatans`
--

LOCK TABLES `kecamatans` WRITE;
/*!40000 ALTER TABLE `kecamatans` DISABLE KEYS */;
INSERT INTO `kecamatans` VALUES (1,'32.74.01','Kejaksan',3.61,14200,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(2,'32.74.02','Kesambi',8.08,21500,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(3,'32.74.03','Lemahwungkuk',6.51,16800,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(4,'32.74.04','Harjamukti',17.62,31400,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(5,'32.74.05','Pekalipan',1.56,9800,'2026-10-16 02:17:30','2026-10-16 02:17:30');
/*!40000 ALTER TABLE `kecamatans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `kegiatan_pemudas`
--

DROP TABLE IF EXISTS `kegiatan_pemudas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `kegiatan_pemudas` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `snapshot_id` varchar(255) DEFAULT NULL,
  `kecamatan_id` bigint(20) unsigned NOT NULL,
  `nama_kegiatan` varchar(255) NOT NULL,
  `bidang_kegiatan` enum('Kewirausahaan','Seni Budaya','Teknologi & Inovasi','Kepemimpinan & Organisasi','Olahraga & Prestasi') NOT NULL,
  `lokasi` varchar(255) NOT NULL,
  `tanggal_mulai` date NOT NULL,
  `tanggal_selesai` date NOT NULL,
  `jumlah_peserta_total` int(10) unsigned NOT NULL DEFAULT 0,
  `jumlah_peserta_pemuda` int(10) unsigned NOT NULL DEFAULT 0,
  `status` enum('terjadwal','berjalan','selesai','dibatalkan') NOT NULL DEFAULT 'selesai',
  `penanggung_jawab` varchar(255) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `kegiatan_pemudas_snapshot_id_unique` (`snapshot_id`),
  KEY `kegiatan_pemudas_created_by_foreign` (`created_by`),
  KEY `kegiatan_pemudas_tanggal_mulai_index` (`tanggal_mulai`),
  KEY `kegiatan_pemudas_kecamatan_id_status_index` (`kecamatan_id`,`status`),
  KEY `kegiatan_pemudas_tanggal_mulai_kecamatan_id_status_index` (`tanggal_mulai`,`kecamatan_id`,`status`),
  CONSTRAINT `kegiatan_pemudas_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `kegiatan_pemudas_kecamatan_id_foreign` FOREIGN KEY (`kecamatan_id`) REFERENCES `kecamatans` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kegiatan_pemudas`
--

LOCK TABLES `kegiatan_pemudas` WRITE;
/*!40000 ALTER TABLE `kegiatan_pemudas` DISABLE KEYS */;
INSERT INTO `kegiatan_pemudas` VALUES (1,NULL,2,'Pelatihan Wirausaha Muda & Inkubasi Bisnis Digital','Kewirausahaan','Creative Hub Gedung Pemuda Cirebon','2026-10-11','2026-10-13',150,140,'selesai','Drs. Hendra Sutisna','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(2,NULL,3,'Festival Tari Tradisional Sintren & Topeng Cirebon Pemuda','Seni Budaya','Panggung Budaya Kasepuhan','2026-10-04','2026-10-06',320,280,'selesai','Novianti, S.Sn','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(3,NULL,4,'Kejuaraan Futsal Antar Karang Taruna Piala Walikota','Olahraga & Prestasi','Sport Hall Kompleks Bima','2026-09-28','2026-09-30',450,420,'selesai','Bambang Irianto, S.Pd','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(4,NULL,1,'Hackathon & Bootcamp Pemuda Inovasi Cirebon Smart City','Teknologi & Inovasi','Auditorium Smart City Balai Kota','2026-09-11','2026-09-13',120,115,'selesai','Ahmad Fauzi, M.T','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(5,NULL,5,'Bazar Kuliner UMKM Pemuda Pesisir & Ekonomi Kreatif','Kewirausahaan','Kawasan Niaga Jagasatru','2026-09-04','2026-09-06',210,190,'selesai','Siti Rohimah, S.E','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(6,NULL,4,'Kemah Bakti Pemuda & Dialog Kepemimpinan Kebangsaan','Kepemimpinan & Organisasi','Bumi Perkemahan Cibolerang','2026-08-27','2026-08-29',260,250,'selesai','Rahmat Hidayat, M.Si','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(7,NULL,1,'Turnamen Bola Voli Pelajar Tingkat Kota Cirebon','Olahraga & Prestasi','GOR Lapangan Kebon Pelok','2026-08-07','2026-08-09',300,290,'selesai','Bambang Irianto, S.Pd','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(8,NULL,2,'Lokakarya Content Creator & Literasi Media Digital Pemuda','Teknologi & Inovasi','Aula Gedung Diskominfo','2026-07-13','2026-07-15',180,175,'selesai','Drs. Hendra Sutisna','Kegiatan monitoring berkala pembinaan kepemudaan oleh DISPORA Kota Cirebon.',1,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(9,'KGT-001',2,'Pelatihan Kewirausahaan & Inkubasi Bisnis Pemuda Kota Cirebon 2025','Kewirausahaan','Aula Gedung Pemuda Cirebon, Kesambi','2025-03-05','2025-03-07',120,112,'selesai','Seksi Kewirausahaan Pemuda','Melahirkan 24 proposal bisnis rintisan pemuda dan 10 produk UMKM terdaftar sertifikasi',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(10,'KGT-002',2,'Pekan Olahraga Pelajar Kota Cirebon (POPKOT) 2025','Olahraga & Prestasi','Kompleks Stadion Bima Kota Cirebon','2025-04-14','2025-04-20',850,810,'selesai','Bidang Pembudayaan Olahraga','Menjaring 45 bibit atlet berprestasi untuk kontingen POPDA Jawa Barat',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(11,'KGT-003',3,'Kemah Bakti Pemuda & Dialog Kepemimpinan Pesisir','Kepemimpinan & Organisasi','Taman Wisata Alam Ade Irma Suryani & Kawasan Lemahwungkuk','2025-05-10','2025-05-12',180,175,'selesai','Seksi Kepemimpinan Pemuda','Deklarasi Pemuda Pesisir Bebas Sampah Plastik dan pembentukan 5 posko relawan kebencanaan',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(12,'KGT-004',1,'Cirebon Youth Digital Fest & Hackathon Inovasi','Teknologi & Inovasi','Auditorium Grage City Mall, Kejaksan','2025-06-20','2025-06-22',220,205,'selesai','Bidang Kepemudaan','Dihasilkan 12 purwarupa aplikasi layanan publik dan lingkungan untuk Kota Cirebon',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(13,'KGT-005',4,'Festival Olahraga Tradisional & Senam Massal Pemuda Harjamukti','Olahraga & Prestasi','Lapangan Kebon Pelok, Harjamukti','2025-07-15','2025-07-16',340,260,'selesai','Seksi Olahraga Rekreasi','Meningkatkan kebugaran jasmani masyarakat pemuda serta melestarikan olahraga egrang, gobak sodor, dan dagongan',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(14,'KGT-006',5,'Turnamen Futsal Antar Kelurahan Piala DISPORA Pekalipan 2025','Olahraga & Prestasi','Cirebon Futsal Center, Pekalipan','2025-08-08','2025-08-11',190,180,'selesai','Bidang Pembudayaan Olahraga','Tim Kelurahan Jagasatru meraih juara pertama, kondusif tanpa insiden',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(15,'KGT-007',1,'Workshop Manajemen Organisasi Kepemudaan & Tata Kelola Keuangan','Kepemimpinan & Organisasi','Hotel Prima Cirebon, Kejaksan','2025-09-12','2025-09-13',95,90,'selesai','Bidang Kepemudaan','40 organisasi kepemudaan terverifikasi administrasi legal dan pelaporan kegiatan',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(16,'KGT-008',2,'Kejuaraan Taekwondo Antar Pelajar & Pemuda Se-Kota Cirebon 2025','Olahraga & Prestasi','Sport Hall Bima, Kesambi','2025-10-18','2025-10-20',310,285,'selesai','Seksi Olahraga Prestasi','Terpilih 18 atlet cadet dan junior untuk pemusatan latihan daerah (Pelatda Cirebon)',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(17,'KGT-009',2,'Rapat Koordinasi Evaluasi Program Kerja & BMD Triwulan IV','Kepemimpinan & Organisasi','Ruang Rapat DISPORA Gedung Pemuda Cirebon','2025-11-15','2025-11-15',45,30,'selesai','Subbag Program & Keuangan','Sinkronisasi serapan anggaran program kepemudaan dan inventarisasi aset sarana olahraga',1,'2026-10-16 02:17:31','2026-10-16 02:17:31'),(18,'KGT-010',2,'Peminjaman dan Pemeliharaan Sarana GOR Bima Madya','Olahraga & Prestasi','Kompleks Stadion Bima Kota Cirebon','2025-12-05','2025-12-07',160,140,'selesai','Unit Pelaksana Fasilitas Olahraga','Fasilitasi gelanggang olahraga untuk latihan bersama pemuda dan atlet daerah berjalan tertib',1,'2026-10-16 02:17:31','2026-10-16 02:17:31');
/*!40000 ALTER TABLE `kegiatan_pemudas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'2026_01_01_000001_create_users_table',1),(2,'2026_01_01_000002_create_kecamatans_table',1),(3,'2026_01_01_000003_create_kegiatan_pemudas_table',1),(4,'2026_01_01_000004_create_app_snapshots_table',1),(5,'2026_09_16_104530_create_peminjaman_saranas_table',1),(6,'2026_09_18_000001_add_integration_fields_to_peminjaman_saranas_table',1),(7,'2026_09_18_000002_add_snapshot_id_to_kegiatan_pemudas_table',1),(8,'2026_09_18_000003_backfill_peminjaman_fasilitas_ids',1),(9,'2026_09_21_080014_create_sarana_prasaranas_table',1),(10,'2026_09_21_083509_create_pegawais_table',1),(11,'2026_09_21_120000_add_tariff_to_peminjaman_saranas_table',1),(12,'2026_09_21_130000_add_transaction_workflow_to_peminjaman_saranas_table',1),(13,'2026_09_22_000001_add_kolam_renang_catherine_surya',1),(14,'2026_09_22_000002_normalize_stadion_bima_2',1),(15,'2026_09_22_100000_add_borrowing_pattern_and_duration_to_peminjaman_saranas_table',1),(16,'2026_09_25_000001_add_perda_tariff_snapshots',1),(17,'2026_09_28_000001_normalize_stadion_bima_utama',1),(18,'2026_09_28_000002_add_payment_proof',1),(19,'2026_09_28_000003_add_gateway_payment',1),(20,'2026_09_28_000004_add_perda_tariff_facilities',1),(21,'2026_09_30_000005_normalize_app_modules_and_private_documents',1),(22,'2026_09_30_000006_remove_orphaned_public_booking_documents',1),(23,'2026_09_30_000007_drop_legacy_app_snapshots',1),(24,'2026_09_30_000008_add_expires_at_to_personal_access_tokens',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pegawais`
--

DROP TABLE IF EXISTS `pegawais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pegawais` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `id_pegawai` varchar(255) NOT NULL,
  `nip` varchar(255) DEFAULT NULL,
  `nama` varchar(255) NOT NULL,
  `jabatan` varchar(255) NOT NULL,
  `unit_kerja` varchar(255) DEFAULT NULL,
  `bidang` varchar(255) DEFAULT NULL,
  `sub_bidang` varchar(255) DEFAULT NULL,
  `pangkat_golongan` varchar(255) DEFAULT NULL,
  `status_kepegawaian` varchar(255) DEFAULT NULL,
  `tahun_masuk` int(11) DEFAULT NULL,
  `tanggal_masuk` date DEFAULT NULL,
  `no_hp` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `keterangan` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `pegawais_id_pegawai_unique` (`id_pegawai`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pegawais`
--

LOCK TABLES `pegawais` WRITE;
/*!40000 ALTER TABLE `pegawais` DISABLE KEYS */;
/*!40000 ALTER TABLE `pegawais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `peminjaman_saranas`
--

DROP TABLE IF EXISTS `peminjaman_saranas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `peminjaman_saranas` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `kode_pengajuan` varchar(255) NOT NULL,
  `fasilitas_id` varchar(255) DEFAULT NULL,
  `fasilitas_nama` varchar(255) NOT NULL,
  `pola_peminjaman` varchar(255) DEFAULT NULL,
  `durasi` int(10) unsigned DEFAULT NULL,
  `tarif_per_jam` decimal(15,2) DEFAULT NULL,
  `biaya_sewa` decimal(15,2) DEFAULT NULL,
  `nama_peminjam` varchar(255) NOT NULL,
  `instansi` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `nomor_telepon` varchar(255) NOT NULL,
  `tanggal_peminjaman` date NOT NULL,
  `jam_mulai` time NOT NULL,
  `jam_selesai` time NOT NULL,
  `keperluan` text NOT NULL,
  `jumlah_peserta` int(10) unsigned NOT NULL DEFAULT 0,
  `status` varchar(255) NOT NULL DEFAULT 'menunggu_verifikasi',
  `booking_status` varchar(255) NOT NULL DEFAULT 'WAITING_PAYMENT',
  `payment_status` varchar(255) NOT NULL DEFAULT 'UNPAID',
  `payment_method` varchar(255) DEFAULT NULL,
  `payment_reference` varchar(255) DEFAULT NULL,
  `paid_at` timestamp NULL DEFAULT NULL,
  `payment_verified_at` timestamp NULL DEFAULT NULL,
  `catatan_admin` text DEFAULT NULL,
  `dokumen_pendukung` text DEFAULT NULL,
  `admin_id` varchar(255) DEFAULT NULL,
  `waktu_keputusan` timestamp NULL DEFAULT NULL,
  `sumber` varchar(255) NOT NULL DEFAULT 'SISAPOR',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `tariff_rule_id` varchar(255) DEFAULT NULL,
  `tariff_version` varchar(255) DEFAULT NULL,
  `tariff_snapshot` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tariff_snapshot`)),
  `usage_parameters` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`usage_parameters`)),
  `payment_proof_path` varchar(255) DEFAULT NULL,
  `gateway_order_id` varchar(255) DEFAULT NULL,
  `gateway_checkout_url` text DEFAULT NULL,
  `gateway_checked_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `peminjaman_saranas_kode_pengajuan_unique` (`kode_pengajuan`),
  UNIQUE KEY `peminjaman_saranas_gateway_order_id_unique` (`gateway_order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `peminjaman_saranas`
--

LOCK TABLES `peminjaman_saranas` WRITE;
/*!40000 ALTER TABLE `peminjaman_saranas` DISABLE KEYS */;
/*!40000 ALTER TABLE `peminjaman_saranas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `peminjaman_sessions`
--

DROP TABLE IF EXISTS `peminjaman_sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `peminjaman_sessions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `peminjaman_id` bigint(20) unsigned NOT NULL,
  `fasilitas_id` varchar(255) NOT NULL,
  `date` date NOT NULL,
  `start` time NOT NULL,
  `end` time NOT NULL,
  PRIMARY KEY (`id`),
  KEY `peminjaman_sessions_peminjaman_id_foreign` (`peminjaman_id`),
  KEY `peminjaman_sessions_fasilitas_id_date_index` (`fasilitas_id`,`date`),
  CONSTRAINT `peminjaman_sessions_peminjaman_id_foreign` FOREIGN KEY (`peminjaman_id`) REFERENCES `peminjaman_saranas` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `peminjaman_sessions`
--

LOCK TABLES `peminjaman_sessions` WRITE;
/*!40000 ALTER TABLE `peminjaman_sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `peminjaman_sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) unsigned NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_access_tokens`
--

LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sarana_prasaranas`
--

DROP TABLE IF EXISTS `sarana_prasaranas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sarana_prasaranas` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `id_sarana` varchar(255) NOT NULL,
  `nama_fasilitas` varchar(255) NOT NULL,
  `jenis_fasilitas` varchar(255) DEFAULT NULL,
  `tipe` varchar(255) DEFAULT NULL,
  `lokasi` varchar(255) NOT NULL,
  `kecamatan` varchar(255) DEFAULT NULL,
  `kapasitas` int(11) NOT NULL DEFAULT 0,
  `kondisi` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `tarif_per_jam` decimal(15,2) DEFAULT NULL,
  `fasilitas_pendukung` text DEFAULT NULL,
  `penanggung_jawab` varchar(255) NOT NULL,
  `kontak_pj` varchar(255) DEFAULT NULL,
  `keterangan` text DEFAULT NULL,
  `dokumentasi_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sarana_prasaranas_id_sarana_unique` (`id_sarana`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sarana_prasaranas`
--

LOCK TABLES `sarana_prasaranas` WRITE;
/*!40000 ALTER TABLE `sarana_prasaranas` DISABLE KEYS */;
INSERT INTO `sarana_prasaranas` VALUES (1,'SAR-006','Kolam Renang Catherine Surya','Kolam Renang','Outdoor','Komplek Kolam Renang Catherine Surya, Cirebon','Kesambi',500,'Baik','Tersedia',0.00,'Kolam renang, ruang bilas, toilet, area tunggu','Unit Pelaksana DISPORA',NULL,'Fasilitas kolam renang untuk latihan dan kegiatan olahraga air.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(2,'SAR-007','Gedung Olahraga Bima / Sport Hall','Gedung Olahraga','Indoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(3,'SAR-008','Lapangan Tenis Bima Madya','Lapangan','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(4,'SAR-009','Kolam Renang/Loncat Indah Bima Madya','Kolam Renang','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(5,'SAR-010','Gedung Merpati Putih','Gedung','Indoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(6,'SAR-011','Gedung Pemuda','Gedung','Indoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(7,'SAR-012','Venue BMX','Venue','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(8,'SAR-013','Lapangan Parkir Catherine Surya untuk Kegiatan','Lapangan Parkir','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(9,'SAR-014','Lapangan Parkir Sekitar Stadion Bima untuk Kegiatan','Lapangan Parkir','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(10,'SAR-015','Gedung Rarasantang','Gedung','Indoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(11,'SAR-016','Lapangan Olahraga Kebon Pelok','Lapangan','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(12,'SAR-017','Lapangan Olahraga Kesenden','Lapangan','Outdoor','Kota Cirebon',NULL,0,'Baik','Tersedia',NULL,NULL,'UPT DISPORA Kota Cirebon',NULL,'Fasilitas master dari Lampiran II Perda Kota Cirebon Nomor 9 Tahun 2025. Lengkapi profil fasilitas di SIMAP.',NULL,'2026-10-16 02:17:26','2026-10-16 02:17:26'),(13,'SAR-001','Gedung Olahraga (GOR) Bima Utama','GOR','Indoor','Kawasan Olahraga Bima, Jl. Brigjen Dharsono By Pass','Kesambi',2500,'Baik','Tersedia',150000.00,'Lantai kayu parquet, scoring board LED, ruang ganti ber-AC, toilet VIP','Dedi Kurniawan, ST (Unit Pelaksana)',NULL,'Lantai kayu parquet standar nasional, scoring board digital, ruang ganti ber-AC.','https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80','2026-10-16 02:17:31','2026-10-16 02:17:31'),(14,'SAR-002','Stadion Utama Madya Bima','Stadion','Outdoor','Kawasan Olahraga Bima, Jl. Brigjen Dharsono By Pass','Kesambi',15000,'Cukup','Dalam Pemeliharaan',300000.00,'Rumput Zoysia Matrella, lintasan atletik 8 line, tribun barat beratap, lampu sorot','Dedi Kurniawan, ST (Unit Pelaksana)',NULL,'Lapangan sepak bola ukuran standar FIFA dan lintasan lari sintetis 8 lintasan.','https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80','2026-10-16 02:17:31','2026-10-16 02:17:31'),(15,'SAR-003','Lapangan Tenis Outdoor Kebonbaru','Lapangan','Outdoor','Jl. Siliwangi No. 12, Kel. Kebonbaru','Kejaksan',300,'Baik','Tersedia',50000.00,'2 line court flexi-pave, penerangan lampu LED malam hari, gazebo istirahat','Koordinator Lapangan Kejaksan',NULL,'2 line court flexi-pave, penerangan lampu LED malam hari.','https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&auto=format&fit=crop&q=80','2026-10-16 02:17:31','2026-10-16 02:17:31'),(16,'SAR-004','Hall Bulutangkis Bima Cirebon','Ruang Olahraga','Indoor','Kawasan Olahraga Bima Samping GOR Utama','Kesambi',600,'Baik','Tersedia',75000.00,'4 lapangan karpet vinyl PBSI, lampu anti-glare, shower air bersih, kantin','Koordinator PBSI / Unit Pelaksana',NULL,'4 lapangan karpet vinyl standar PBSI dengan pencahayaan anti-glare.','https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=80','2026-10-16 02:17:31','2026-10-16 02:17:31'),(17,'SAR-005','Lapangan Sepak Bola & Atletik Kesambi','Lapangan','Outdoor','Jl. Drajat, Kel. Drajat','Kesambi',1200,'Cukup','Tersedia',60000.00,'Gawang standar, bangku cadangan pemain, toilet umum, pagar keliling','Unit Pelaksana Lapangan Kesambi',NULL,'Digunakan rutin oleh SSB lokal dan kompetisi tingkat kelurahan/kecamatan.','https://images.unsplash.com/photo-1529900245534-47fbf8221565?w=600&auto=format&fit=crop&q=80','2026-10-16 02:17:31','2026-10-16 02:17:31');
/*!40000 ALTER TABLE `sarana_prasaranas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_admin`
--

DROP TABLE IF EXISTS `tbl_admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_admin` (
  `id_admin` varchar(20) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `username` varchar(60) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('admin','pimpinan') NOT NULL DEFAULT 'admin',
  `nip` varchar(40) DEFAULT NULL,
  `jabatan` varchar(150) NOT NULL,
  `avatar_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_admin`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_admin`
--

LOCK TABLES `tbl_admin` WRITE;
/*!40000 ALTER TABLE `tbl_admin` DISABLE KEYS */;
INSERT INTO `tbl_admin` VALUES ('ADM001','Admin Dispora','admin_dispora','admin@dispora.cirebon.go.id','$2y$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/XyO','admin','197005151998031001','Administrator Sistem',NULL,'2026-09-13 11:44:25'),('ADM002','Kepala Dinas Dispora','kadin_dispora','kepala@dispora.cirebon.go.id','$2y$10$kHlNESVHyPvRMB5lXaXu3uwVbG1UKCyZMXClEZPn0sXQhVqADgQea','pimpinan','196512101990031002','Kepala Dinas',NULL,'2026-09-13 11:44:25');
/*!40000 ALTER TABLE `tbl_admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_bidang`
--

DROP TABLE IF EXISTS `tbl_bidang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_bidang` (
  `id_bidang` varchar(20) NOT NULL,
  `nama_bidang` varchar(100) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  PRIMARY KEY (`id_bidang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_bidang`
--

LOCK TABLES `tbl_bidang` WRITE;
/*!40000 ALTER TABLE `tbl_bidang` DISABLE KEYS */;
INSERT INTO `tbl_bidang` VALUES ('BID001','Kepemudaan','Kegiatan pengembangan kepemudaan'),('BID002','Keolahragaan','Kegiatan pengembangan olahraga');
/*!40000 ALTER TABLE `tbl_bidang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_cabang_olahraga`
--

DROP TABLE IF EXISTS `tbl_cabang_olahraga`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_cabang_olahraga` (
  `id_cabor` varchar(20) NOT NULL,
  `nama_cabor` varchar(100) NOT NULL,
  `kategori_olahraga` enum('Permainan','Bela Diri','Terukur','Akurasi','Lainnya') NOT NULL DEFAULT 'Permainan',
  `induk_organisasi` varchar(100) NOT NULL,
  PRIMARY KEY (`id_cabor`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_cabang_olahraga`
--

LOCK TABLES `tbl_cabang_olahraga` WRITE;
/*!40000 ALTER TABLE `tbl_cabang_olahraga` DISABLE KEYS */;
INSERT INTO `tbl_cabang_olahraga` VALUES ('CAB001','Futsal','Permainan','Asosiasi Futsal Indonesia'),('CAB002','Bulu Tangkis','Permainan','Asosiasi Bulu Tangkis Indonesia'),('CAB003','Karate','Bela Diri','Federasi Karate Indonesia'),('CAB004','Silat','Bela Diri','Persinas Silat'),('CAB005','Tenis Meja','Permainan','Asosiasi Tenis Meja Indonesia');
/*!40000 ALTER TABLE `tbl_cabang_olahraga` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_dokumentasi`
--

DROP TABLE IF EXISTS `tbl_dokumentasi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_dokumentasi` (
  `id_dokumentasi` varchar(20) NOT NULL,
  `id_kegiatan` varchar(20) DEFAULT NULL,
  `nama_kegiatan_ref` varchar(255) NOT NULL,
  `tipe_file` varchar(50) NOT NULL,
  `nama_file` varchar(255) NOT NULL,
  `path_file` varchar(255) NOT NULL,
  `ukuran_kb` int(10) unsigned NOT NULL,
  `caption` text NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `uploaded_by` varchar(60) NOT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_dokumentasi`),
  KEY `fk_dok_kegiatan` (`id_kegiatan`),
  CONSTRAINT `fk_dok_kegiatan` FOREIGN KEY (`id_kegiatan`) REFERENCES `tbl_kegiatan` (`id_kegiatan`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_dokumentasi`
--

LOCK TABLES `tbl_dokumentasi` WRITE;
/*!40000 ALTER TABLE `tbl_dokumentasi` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_dokumentasi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_kategori_kegiatan`
--

DROP TABLE IF EXISTS `tbl_kategori_kegiatan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_kategori_kegiatan` (
  `id_kategori` varchar(20) NOT NULL,
  `id_bidang` varchar(20) NOT NULL,
  `nama_kategori` varchar(150) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  PRIMARY KEY (`id_kategori`),
  KEY `fk_kategori_bidang` (`id_bidang`),
  CONSTRAINT `fk_kategori_bidang` FOREIGN KEY (`id_bidang`) REFERENCES `tbl_bidang` (`id_bidang`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_kategori_kegiatan`
--

LOCK TABLES `tbl_kategori_kegiatan` WRITE;
/*!40000 ALTER TABLE `tbl_kategori_kegiatan` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_kategori_kegiatan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_kegiatan`
--

DROP TABLE IF EXISTS `tbl_kegiatan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_kegiatan` (
  `id_kegiatan` varchar(20) NOT NULL,
  `nama_kegiatan` varchar(255) NOT NULL,
  `bidang_utama` enum('Kepemudaan','Keolahragaan') NOT NULL,
  `bidang_induk` enum('Sekretariatan','Bidang Kepemudaan','Bidang Keolahragaan','Unit Pelaksana') NOT NULL DEFAULT 'Bidang Kepemudaan',
  `klasifikasi_pilar` varchar(150) DEFAULT NULL,
  `kategori_bentuk_kegiatan` varchar(150) DEFAULT NULL,
  `kategori` varchar(150) NOT NULL,
  `id_cabor` varchar(20) DEFAULT NULL,
  `tanggal_mulai` date NOT NULL,
  `tanggal_selesai` date NOT NULL,
  `jenis_lokasi` enum('Dalam Kota','Luar Kota') NOT NULL DEFAULT 'Dalam Kota',
  `lokasi` varchar(200) NOT NULL,
  `lokasi_spesifik` varchar(255) DEFAULT NULL,
  `kecamatan` enum('Kejaksan','Kesambi','Lemahwungkuk','Harjamukti','Pekalipan') NOT NULL,
  `jumlah_peserta` int(10) unsigned NOT NULL DEFAULT 0,
  `jumlah_peserta_pemuda` int(10) unsigned NOT NULL DEFAULT 0,
  `usia_responden` int(10) unsigned NOT NULL DEFAULT 0,
  `status_kegiatan` enum('Terlaksana','Sedang Berjalan','Direncanakan','Dibatalkan') NOT NULL DEFAULT 'Direncanakan',
  `hasil_kegiatan` text DEFAULT NULL,
  `anggaran_sumber` varchar(150) DEFAULT NULL,
  `keterangan` text DEFAULT NULL,
  `penanggung_jawab` varchar(150) NOT NULL,
  `id_admin` varchar(20) DEFAULT NULL,
  `waktu_input` datetime DEFAULT NULL,
  `user_input` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_kegiatan`),
  KEY `fk_kegiatan_cabor` (`id_cabor`),
  KEY `fk_kegiatan_admin` (`id_admin`),
  KEY `idx_kegiatan_wilayah` (`kecamatan`,`tanggal_mulai`),
  CONSTRAINT `fk_kegiatan_admin` FOREIGN KEY (`id_admin`) REFERENCES `tbl_admin` (`id_admin`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_kegiatan_cabor` FOREIGN KEY (`id_cabor`) REFERENCES `tbl_cabang_olahraga` (`id_cabor`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_kegiatan`
--

LOCK TABLES `tbl_kegiatan` WRITE;
/*!40000 ALTER TABLE `tbl_kegiatan` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_kegiatan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_laporan`
--

DROP TABLE IF EXISTS `tbl_laporan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_laporan` (
  `id_laporan` varchar(20) NOT NULL,
  `nomor_surat` varchar(100) NOT NULL,
  `judul_laporan` varchar(255) NOT NULL,
  `jenis_laporan` enum('Monev Semesteran','Statistik Tahunan','Evaluasi Cabor','Rekapitulasi Wilayah') NOT NULL,
  `periode` varchar(20) NOT NULL,
  `tahun` year(4) NOT NULL,
  `kecamatan` varchar(50) NOT NULL DEFAULT 'Semua Kecamatan',
  `dibuat_oleh` varchar(150) NOT NULL,
  `tanggal_generate` date NOT NULL,
  `status` enum('Final','Draft','Diverifikasi') NOT NULL DEFAULT 'Final',
  PRIMARY KEY (`id_laporan`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_laporan`
--

LOCK TABLES `tbl_laporan` WRITE;
/*!40000 ALTER TABLE `tbl_laporan` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_laporan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_log_aktivitas`
--

DROP TABLE IF EXISTS `tbl_log_aktivitas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_log_aktivitas` (
  `id_log` varchar(20) NOT NULL,
  `id_admin` varchar(20) DEFAULT NULL,
  `nama_admin` varchar(150) NOT NULL,
  `role` enum('admin','pimpinan') NOT NULL,
  `aktivitas` enum('INSERT','UPDATE','DELETE','EXPORT','LOGIN','GENERATE_REPORT') NOT NULL,
  `tabel_target` varchar(100) NOT NULL,
  `id_target` varchar(50) DEFAULT NULL,
  `deskripsi` text NOT NULL,
  `waktu` timestamp NOT NULL DEFAULT current_timestamp(),
  `ip_address` varchar(50) NOT NULL,
  PRIMARY KEY (`id_log`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_log_aktivitas`
--

LOCK TABLES `tbl_log_aktivitas` WRITE;
/*!40000 ALTER TABLE `tbl_log_aktivitas` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_log_aktivitas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_lokasi`
--

DROP TABLE IF EXISTS `tbl_lokasi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_lokasi` (
  `id_lokasi` varchar(20) NOT NULL,
  `nama_lokasi` varchar(150) NOT NULL,
  `alamat` text NOT NULL,
  `kecamatan` enum('Kejaksan','Kesambi','Lemahwungkuk','Harjamukti','Pekalipan') NOT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  PRIMARY KEY (`id_lokasi`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_lokasi`
--

LOCK TABLES `tbl_lokasi` WRITE;
/*!40000 ALTER TABLE `tbl_lokasi` DISABLE KEYS */;
INSERT INTO `tbl_lokasi` VALUES ('LOK001','Lapangan Kejaksan','Jl. Dipati Ukur No. 1, Kejaksan','Kejaksan',NULL,NULL),('LOK002','Gedung Olahraga Kesambi','Jl. Perjuangan No. 45, Kesambi','Kesambi',NULL,NULL),('LOK003','Stadium Lemahwungkuk','Jl. Ahmad Yani No. 78, Lemahwungkuk','Lemahwungkuk',NULL,NULL),('LOK004','Lapangan Harjamukti','Jl. Kranji No. 23, Harjamukti','Harjamukti',NULL,NULL),('LOK005','Pusat Olahraga Pekalipan','Jl. Veteran No. 56, Pekalipan','Pekalipan',NULL,NULL);
/*!40000 ALTER TABLE `tbl_lokasi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_monev`
--

DROP TABLE IF EXISTS `tbl_monev`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_monev` (
  `id_monev` varchar(20) NOT NULL,
  `periode` varchar(20) NOT NULL,
  `tahun` year(4) NOT NULL,
  `semester` enum('Semester 1','Semester 2') NOT NULL,
  `kecamatan` enum('Kejaksan','Kesambi','Lemahwungkuk','Harjamukti','Pekalipan') NOT NULL,
  `jumlah_pemuda_terdata` int(10) unsigned NOT NULL DEFAULT 0,
  `jumlah_pemuda_aktif` int(10) unsigned NOT NULL DEFAULT 0,
  `jumlah_pemuda_berprestasi` int(10) unsigned NOT NULL DEFAULT 0,
  `jumlah_organisasi` int(10) unsigned NOT NULL DEFAULT 0,
  `bidang_minat_dominan` varchar(100) NOT NULL,
  `jumlah_kegiatan` int(10) unsigned NOT NULL DEFAULT 0,
  `tingkat_keaktifan_pct` decimal(5,2) GENERATED ALWAYS AS (if(`jumlah_pemuda_terdata` > 0,`jumlah_pemuda_aktif` / `jumlah_pemuda_terdata` * 100,0)) STORED,
  `temuan_lapangan` text NOT NULL,
  `rekomendasi_kebijakan` text NOT NULL,
  `catatan` text DEFAULT NULL,
  `petugas_monev` varchar(150) NOT NULL,
  `id_admin` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_monev`),
  KEY `fk_monev_admin` (`id_admin`),
  KEY `idx_monev_periode` (`periode`,`kecamatan`),
  CONSTRAINT `fk_monev_admin` FOREIGN KEY (`id_admin`) REFERENCES `tbl_admin` (`id_admin`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_monev`
--

LOCK TABLES `tbl_monev` WRITE;
/*!40000 ALTER TABLE `tbl_monev` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_monev` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_pemuda`
--

DROP TABLE IF EXISTS `tbl_pemuda`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_pemuda` (
  `id_pemuda` varchar(20) NOT NULL,
  `kode_registrasi` varchar(50) NOT NULL,
  `nama_inisial` varchar(100) NOT NULL,
  `kecamatan` enum('Kejaksan','Kesambi','Lemahwungkuk','Harjamukti','Pekalipan') NOT NULL,
  `kelurahan` varchar(100) NOT NULL,
  `kelompok_usia` enum('16-18 Tahun','19-24 Tahun','25-30 Tahun') NOT NULL,
  `jenis_kelamin` enum('L','P') NOT NULL,
  `status_aktif` enum('Aktif','Non-Aktif','Cukup Aktif') NOT NULL DEFAULT 'Aktif',
  `bidang_minat` varchar(100) NOT NULL,
  `organisasi_komunitas` varchar(150) DEFAULT NULL,
  `status_prestasi` enum('Pernah Berprestasi','Belum') NOT NULL DEFAULT 'Belum',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_pemuda`),
  UNIQUE KEY `kode_registrasi` (`kode_registrasi`),
  KEY `idx_pemuda_kecamatan` (`kecamatan`,`status_aktif`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_pemuda`
--

LOCK TABLES `tbl_pemuda` WRITE;
/*!40000 ALTER TABLE `tbl_pemuda` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_pemuda` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_prestasi`
--

DROP TABLE IF EXISTS `tbl_prestasi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_prestasi` (
  `id_prestasi` varchar(20) NOT NULL,
  `id_pemuda` varchar(20) DEFAULT NULL,
  `nama_atlet_pemuda` varchar(150) NOT NULL,
  `kecamatan` enum('Kejaksan','Kesambi','Lemahwungkuk','Harjamukti','Pekalipan') NOT NULL,
  `bidang` enum('Olahraga','Kepemudaan','Kewirausahaan','Seni Budaya','Teknologi') NOT NULL,
  `nama_prestasi` varchar(255) NOT NULL,
  `kejuaraan_event` varchar(255) NOT NULL,
  `tingkat` enum('Kecamatan','Kota','Provinsi','Nasional','Internasional') NOT NULL,
  `peringkat` varchar(100) NOT NULL,
  `tahun` year(4) NOT NULL,
  `cabor_or_kategori` varchar(150) DEFAULT NULL,
  `keterangan` text DEFAULT NULL,
  PRIMARY KEY (`id_prestasi`),
  KEY `fk_prestasi_pemuda` (`id_pemuda`),
  KEY `idx_prestasi_tahun` (`tahun`,`tingkat`),
  CONSTRAINT `fk_prestasi_pemuda` FOREIGN KEY (`id_pemuda`) REFERENCES `tbl_pemuda` (`id_pemuda`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_prestasi`
--

LOCK TABLES `tbl_prestasi` WRITE;
/*!40000 ALTER TABLE `tbl_prestasi` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_prestasi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `nip` varchar(30) DEFAULT NULL,
  `jabatan` varchar(255) DEFAULT NULL,
  `role` enum('admin','pimpinan') NOT NULL DEFAULT 'admin',
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`),
  UNIQUE KEY `users_email_unique` (`email`),
  KEY `users_role_index` (`role`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Administrator DISPORA','admin_dispora','admin@dispora.cirebonkota.go.id','19850315 201001 1 002','Pranata Komputer Ahli Muda','admin','$2y$12$WkwOzaGAcCb6yJJbcRA7Uex9ww.HsUQX27/jgnJVs7VnyDcpxJVay',NULL,'2026-10-16 02:17:30','2026-10-16 02:17:30'),(2,'Dr. H. Irawan Wahyono, M.Pd','kadin_dispora','kadin@dispora.cirebonkota.go.id','19750812 199903 1 004','Kepala Dinas Pemuda dan Olahraga Kota Cirebon','pimpinan','$2y$12$HLiyTtxwG1fH.dmCSrYrku7olO19I.iXDSTugC9Udj/rrm5BLDd0e',NULL,'2026-10-16 02:17:30','2026-10-16 02:17:30');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'db_dispora_cirebon_monev'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-16  9:21:20
