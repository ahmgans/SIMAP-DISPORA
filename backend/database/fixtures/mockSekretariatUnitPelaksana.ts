import {
  SuratMasuk,
  SuratKeluar,
  Disposisi,
  AgendaAdministrasi,
  DokumenUmum,
  Pegawai,
  CutiIzin,
  SuratTugas,
  PelatihanPegawai,
  BarangBMD,
  MutasiBMD,
  PemeliharaanBMD,
  InventarisasiBMD,
  ProgramDispora,
  TargetProgram,
  AnggaranKeuangan,
  RealisasiKeuangan,
  SaranaPrasarana,
  PeminjamanSarana,
  PemeliharaanSarana
} from '../../../src/types';

// =========================================================================
// 1. DATA SEKRETARIAT - UMUM
// =========================================================================

export const INITIAL_SURAT_MASUK: SuratMasuk[] = [
  {
    id_surat: 'SM-2026-001',
    nomor_surat: '005/214/Dispora-Jbr/2026',
    tanggal_surat: '2026-01-15',
    tanggal_terima: '2026-01-18',
    pengirim: 'Dinas Pemuda dan Olahraga Provinsi Jawa Barat',
    perihal: 'Undangan Rapat Koordinasi Teknis POPDA XIV Jawa Barat 2026',
    sifat_surat: 'Penting',
    tujuan_disposisi: 'Kepala Dinas / Bidang Keolahragaan',
    status: 'Didisposisi',
    file_surat: 'surat_rakor_popda_2026.pdf',
    keterangan: 'Diagendakan untuk dihadiri oleh Kepala Bidang Keolahragaan beserta staf.',
    created_at: '2026-01-18 09:30:00'
  },
  {
    id_surat: 'SM-2026-002',
    nomor_surat: 'B-120/Kemenpora/D.II-1/01/2026',
    tanggal_surat: '2026-01-20',
    tanggal_terima: '2026-01-22',
    pengirim: 'Deputi Pemberdayaan Pemuda Kemenpora RI',
    perihal: 'Sosialisasi Program Bantuan Inkubator Wirausaha Muda Kota Cirebon',
    sifat_surat: 'Segera',
    tujuan_disposisi: 'Bidang Kepemudaan',
    status: 'Diproses',
    file_surat: 'sosialisasi_kemenpora_wirausaha.pdf',
    keterangan: 'Tindak lanjut koordinasi dengan komunitas pemuda binaan DISPORA.',
    created_at: '2026-01-22 10:15:00'
  },
  {
    id_surat: 'SM-2026-003',
    nomor_surat: '042/KONI-CRB/II/2026',
    tanggal_surat: '2026-02-02',
    tanggal_terima: '2026-02-03',
    pengirim: 'KONI Kota Cirebon',
    perihal: 'Pengajuan Rekomendasi Penggunaan GOR Bima untuk Pelatda Atletik',
    sifat_surat: 'Biasa',
    tujuan_disposisi: 'Unit Pelaksana',
    status: 'Selesai',
    file_surat: 'rekomendasi_koni_bima.pdf',
    keterangan: 'Telah diverifikasi dan dijadwalkan oleh Unit Pelaksana.',
    created_at: '2026-02-03 11:00:00'
  },
  {
    id_surat: 'SM-2026-004',
    nomor_surat: '089/KNPI-CRB/II/2026',
    tanggal_surat: '2026-02-10',
    tanggal_terima: '2026-02-12',
    pengirim: 'DPD KNPI Kota Cirebon',
    perihal: 'Permohonan Narasumber Dialog Kepemudaan Kebangsaan',
    sifat_surat: 'Penting',
    tujuan_disposisi: 'Sekretaris Dinas / Seksi Kepemudaan',
    status: 'Didisposisi',
    file_surat: 'permohonan_narasumber_knpi.pdf',
    keterangan: 'Disposisi narasumber disetujui.',
    created_at: '2026-02-12 13:20:00'
  }
];

export const INITIAL_SURAT_KELUAR: SuratKeluar[] = [
  {
    id_surat: 'SK-2026-001',
    nomor_surat: '005/112-Sekret/DISPORA/2026',
    tanggal: '2026-01-19',
    tujuan: 'Ketua Umum Pengcab Cabor se-Kota Cirebon',
    perihal: 'Rapat Persiapan Seleksi Atlet Daerah Popda Jabar 2026',
    penanggung_jawab: 'Kepala Bidang Keolahragaan',
    status: 'Terkirim',
    file_surat: 'undangan_pengcab_popda.pdf',
    keterangan: 'Telah terkirim via kurir resmi dan WhatsApp blast organisasi.',
    created_at: '2026-01-19 14:00:00'
  },
  {
    id_surat: 'SK-2026-002',
    nomor_surat: '426/189-Dispora/2026',
    tanggal: '2026-01-25',
    tujuan: 'Kepala Bapelitbangda Kota Cirebon',
    perihal: 'Penyampaian Rencana Kerja Anggaran (RKA) DISPORA TA 2026',
    penanggung_jawab: 'Kasubag Program & Keuangan',
    status: 'Terkirim',
    file_surat: 'pengantar_rka_2026.pdf',
    keterangan: 'Telah diterima oleh loket persuratan Bapelitbangda.',
    created_at: '2026-01-25 10:45:00'
  },
  {
    id_surat: 'SK-2026-003',
    nomor_surat: '028/220-Sekret/DISPORA/2026',
    tanggal: '2026-02-08',
    tujuan: 'BPKPD Kota Cirebon',
    perihal: 'Laporan Hasil Inventarisasi BMD DISPORA Semester II 2025',
    penanggung_jawab: 'Pengurus Barang DISPORA',
    status: 'Persetujuan',
    file_surat: 'laporan_bmd_semester_ii.pdf',
    keterangan: 'Menunggu tanda tangan pengesahan Kepala Dinas.',
    created_at: '2026-02-08 09:15:00'
  }
];

export const INITIAL_DISPOSISI: Disposisi[] = [
  {
    id_disposisi: 'DSP-2026-001',
    id_surat: 'SM-2026-001',
    nomor_surat_ref: '005/214/Dispora-Jbr/2026',
    perihal_ref: 'Undangan Rapat Koordinasi Teknis POPDA XIV Jawa Barat 2026',
    dari: 'Kepala Dinas',
    ditujukan_kepada: 'Kabid Keolahragaan & Tim Pendamping',
    instruksi: 'Hadiri rakor teknis, siapkan rekap atlet potensi peraih medali, laporkan hasil.',
    tanggal_disposisi: '2026-01-18',
    deadline: '2026-01-25',
    status: 'Selesai',
    catatan: 'Telah dihadiri pada 24 Jan 2026 di Bandung. Laporan hasil telah diterima.'
  },
  {
    id_disposisi: 'DSP-2026-002',
    id_surat: 'SM-2026-002',
    nomor_surat_ref: 'B-120/Kemenpora/D.II-1/01/2026',
    perihal_ref: 'Sosialisasi Program Bantuan Inkubator Wirausaha Muda',
    dari: 'Kepala Dinas',
    ditujukan_kepada: 'Kabid Kepemudaan / Kasi Kewirausahaan',
    instruksi: 'Petakan 50 wirausaha muda produktif dari 5 kecamatan untuk diikutsertakan.',
    tanggal_disposisi: '2026-01-22',
    deadline: '2026-02-15',
    status: 'Diproses',
    catatan: 'Dalam proses kurasi berkas pemohon wirausaha muda.'
  },
  {
    id_disposisi: 'DSP-2026-003',
    id_surat: 'SM-2026-004',
    nomor_surat_ref: '089/KNPI-CRB/II/2026',
    perihal_ref: 'Permohonan Narasumber Dialog Kepemudaan Kebangsaan',
    dari: 'Sekretaris Dinas',
    ditujukan_kepada: 'Kasubag Umum & Kepegawaian',
    instruksi: 'Terbitkan Surat Perintah Tugas untuk Sekretaris Dinas sebagai narasumber.',
    tanggal_disposisi: '2026-02-12',
    deadline: '2026-02-18',
    status: 'Belum ditindaklanjuti',
    catatan: 'Menunggu konfirmasi final rundown dari panitia KNPI.'
  }
];

export const INITIAL_AGENDA_ADMINISTRASI: AgendaAdministrasi[] = [
  {
    id_agenda: 'AGD-2026-001',
    nama_agenda: 'Rapat Staf Koordinasi Awal Tahun DISPORA 2026',
    jenis_agenda: 'Rapat Internal',
    tanggal: '2026-01-08',
    waktu: '09.00 - 12.00 WIB',
    lokasi: 'Ruang Rapat Utama DISPORA Cirebon',
    penanggung_jawab: 'Sekretaris Dinas',
    status: 'Selesai',
    keterangan: 'Pembahasan target kinerja tahun 2026 dan pembagian penugasan kegiatan.'
  },
  {
    id_agenda: 'AGD-2026-002',
    nama_agenda: 'Bimtek Pengelolaan Sarana Prasarana Olahraga Terpadu',
    jenis_agenda: 'Bimtek',
    tanggal: '2026-02-20',
    waktu: '08.30 - 15.00 WIB',
    lokasi: 'Aula GOR Bima Cirebon',
    penanggung_jawab: 'Unit Pelaksana',
    status: 'Direncanakan',
    keterangan: 'Diikuti seluruh koordinator lapangan sarana olahraga se-Kota Cirebon.'
  },
  {
    id_agenda: 'AGD-2026-003',
    nama_agenda: 'Apel Pagi Gabungan & Evaluasi Capaian Renja Triwulan I',
    jenis_agenda: 'Upacara / Apel',
    tanggal: '2026-03-02',
    waktu: '07.30 - 08.30 WIB',
    lokasi: 'Halaman Kantor DISPORA Kota Cirebon',
    penanggung_jawab: 'Subag Kepegawaian',
    status: 'Direncanakan',
    keterangan: 'Pembina apel: Kepala Dinas.'
  }
];

export const INITIAL_DOKUMEN_UMUM: DokumenUmum[] = [
  {
    id_dokumen: 'DOK-001',
    judul: 'Renstra DISPORA Kota Cirebon Tahun 2024-2026',
    kategori: 'Dokumen Lain',
    nomor_dokumen: '050/118-RENSTRA/2024',
    tanggal: '2024-01-10',
    file_nama: 'Renstra_Dispora_Cirebon_2024_2026.pdf',
    ukuran_kb: 4850,
    uploaded_by: 'Kasubag Program',
    keterangan: 'Dokumen panduan perencanaan strategis dinas 3 tahunan.'
  },
  {
    id_dokumen: 'DOK-002',
    judul: 'Notulen Rapat Koordinasi Evaluasi Keolahragaan Semester II',
    kategori: 'Notulen',
    nomor_dokumen: 'NOT-042/DISPORA/2025',
    tanggal: '2025-12-28',
    file_nama: 'Notulen_Rakor_Keolahragaan_2025.pdf',
    ukuran_kb: 840,
    uploaded_by: 'Sekretariat Umum',
    keterangan: 'Catatan rekomendasi pembinaan atlet muda berprestasi.'
  },
  {
    id_dokumen: 'DOK-003',
    judul: 'Berita Acara Rekonsiliasi Aset BMD DISPORA 2025',
    kategori: 'Berita Acara',
    nomor_dokumen: 'BA-028/ASET/DISPORA/2025',
    tanggal: '2025-12-30',
    file_nama: 'BA_Rekonsiliasi_BMD_2025.pdf',
    ukuran_kb: 1220,
    uploaded_by: 'Pengurus Barang',
    keterangan: 'Telah diverifikasi BPKPD Kota Cirebon.'
  }
];

// =========================================================================
// 2. DATA SEKRETARIAT - KEPEGAWAIAN
// =========================================================================

export const INITIAL_PEGAWAI: Pegawai[] = [
  {
    id_pegawai: 'PGW-001',
    nip: '19681120 199403 1 005',
    nama: 'Drs. H. Sutisna, M.Pd',
    jabatan: 'Kepala Dinas',
    unit_kerja: 'Sekretariat',
    status_kepegawaian: 'PNS',
    tahun_masuk: 1994,
    keterangan: 'Pembina Utama Muda (IV/c)'
  },
  {
    id_pegawai: 'PGW-002',
    nip: '19750812 199903 1 004',
    nama: 'Dr. H. Irawan Wahyono, M.Pd',
    jabatan: 'Sekretaris Dinas',
    unit_kerja: 'Sekretariat',
    status_kepegawaian: 'PNS',
    tahun_masuk: 1999,
    keterangan: 'Pembina Tingkat I (IV/b)'
  },
  {
    id_pegawai: 'PGW-003',
    nip: '19790412 200501 1 008',
    nama: 'Bambang Sugiarto, S.IP, M.Si',
    jabatan: 'Kasubag Umum & Kepegawaian',
    unit_kerja: 'Sekretariat',
    status_kepegawaian: 'PNS',
    tahun_masuk: 2005,
    keterangan: 'Penata Tingkat I (III/d)'
  },
  {
    id_pegawai: 'PGW-004',
    nip: '19820516 200801 2 011',
    nama: 'Rina Marlina, SE, M.M',
    jabatan: 'Kepala Bidang Kepemudaan',
    unit_kerja: 'Bidang Kepemudaan',
    status_kepegawaian: 'PNS',
    tahun_masuk: 2008,
    keterangan: 'Penata Tingkat I (III/d)'
  },
  {
    id_pegawai: 'PGW-005',
    nip: '19840319 200902 1 003',
    nama: 'Ahmad Fauzi, S.Pd',
    jabatan: 'Kepala Bidang Keolahragaan',
    unit_kerja: 'Bidang Keolahragaan',
    status_kepegawaian: 'PNS',
    tahun_masuk: 2009,
    keterangan: 'Penata (III/c)'
  },
  {
    id_pegawai: 'PGW-006',
    nip: '19880724 201101 1 007',
    nama: 'Dedi Kurniawan, ST',
    jabatan: 'Kepala Unit Pelaksana Sarpras Olahraga',
    unit_kerja: 'Unit Pelaksana',
    status_kepegawaian: 'PNS',
    tahun_masuk: 2011,
    keterangan: 'Penata (III/c)'
  },
  {
    id_pegawai: 'PGW-007',
    nip: '19951014 202321 1 002',
    nama: 'Faisal Ramdhan, S.Or',
    jabatan: 'Analis Olahraga & Prestasi',
    unit_kerja: 'Bidang Keolahragaan',
    status_kepegawaian: 'PPPK',
    tahun_masuk: 2023,
    keterangan: 'Ahli Pertama'
  },
  {
    id_pegawai: 'PGW-008',
    nip: '19960822 202421 2 005',
    nama: 'Siti Rahmawati, S.Sos',
    jabatan: 'Pranata Kepemudaan & Kemitraan',
    unit_kerja: 'Bidang Kepemudaan',
    status_kepegawaian: 'PPPK',
    tahun_masuk: 2024,
    keterangan: 'Ahli Pertama'
  },
  {
    id_pegawai: 'PGW-009',
    nip: '-',
    nama: 'Rizki Maulana, A.Md',
    jabatan: 'Teknisi Lapangan & Pemeliharaan Sarana',
    unit_kerja: 'Unit Pelaksana',
    status_kepegawaian: 'Non-ASN',
    tahun_masuk: 2022,
    keterangan: 'Tenaga Harian Lepas Operasional Bima'
  }
];

export const INITIAL_CUTI_IZIN: CutiIzin[] = [
  {
    id_cuti: 'CUT-2026-001',
    id_pegawai: 'PGW-007',
    nama_pegawai: 'Faisal Ramdhan, S.Or',
    jenis: 'Cuti Tahunan',
    tanggal_mulai: '2026-02-16',
    tanggal_selesai: '2026-02-18',
    lama_hari: 3,
    alasan: 'Keperluan keluarga di luar kota',
    status: 'Disetujui',
    verified_by: 'Sekretaris Dinas',
    verified_at: '2026-02-12 11:20:00'
  },
  {
    id_cuti: 'CUT-2026-002',
    id_pegawai: 'PGW-008',
    nama_pegawai: 'Siti Rahmawati, S.Sos',
    jenis: 'Cuti Sakit',
    tanggal_mulai: '2026-02-23',
    tanggal_selesai: '2026-02-24',
    lama_hari: 2,
    alasan: 'Rawat jalan dokter (surat keterangan dokter terlampir)',
    status: 'Disetujui',
    file_pendukung: 'surat_dokter_rahma.pdf',
    verified_by: 'Kasubag Kepegawaian',
    verified_at: '2026-02-23 08:30:00'
  }
];

export const INITIAL_SURAT_TUGAS: SuratTugas[] = [
  {
    id_surat_tugas: 'ST-2026-001',
    nomor_surat: '800/012-ST/DISPORA/2026',
    tanggal: '2026-01-23',
    tanggal_mulai: '2026-01-23',
    tanggal_selesai: '2026-01-25',
    pegawai_ids: ['PGW-005', 'PGW-007'],
    nama_pegawai_list: ['Ahmad Fauzi, S.Pd', 'Faisal Ramdhan, S.Or'],
    pegawai_ditugaskan: ['Ahmad Fauzi, S.Pd', 'Faisal Ramdhan, S.Or'],
    tujuan: 'Dinas Pemuda dan Olahraga Provinsi Jawa Barat, Bandung',
    kegiatan: 'Menghadiri Rapat Koordinasi Teknis Popda XIV Jawa Barat 2026',
    maksud_tugas: 'Menghadiri Rapat Koordinasi Teknis Popda XIV Jawa Barat 2026',
    lokasi: 'Gedung Sate / Dispora Jabar',
    anggaran_pembebanan: 'DPA-SKPD Dispora Kota Cirebon TA 2026',
    status: 'Selesai',
    file_surat: 'surat_tugas_popda.pdf'
  },
  {
    id_surat_tugas: 'ST-2026-002',
    nomor_surat: '800/035-ST/DISPORA/2026',
    tanggal: '2026-02-14',
    tanggal_mulai: '2026-02-14',
    tanggal_selesai: '2026-02-16',
    pegawai_ids: ['PGW-004', 'PGW-008'],
    nama_pegawai_list: ['Rina Marlina, SE, M.M', 'Siti Rahmawati, S.Sos'],
    pegawai_ditugaskan: ['Rina Marlina, SE, M.M', 'Siti Rahmawati, S.Sos'],
    tujuan: 'Sentra Pemuda Kewirausahaan Lemahwungkuk & Harjamukti',
    kegiatan: 'Monitoring Lapangan Perkembangan Kelompok Wirausaha Pemuda Pesisir',
    maksud_tugas: 'Monitoring Lapangan Perkembangan Kelompok Wirausaha Pemuda Pesisir',
    lokasi: 'Kecamatan Lemahwungkuk dan Harjamukti',
    anggaran_pembebanan: 'APBD Kota Cirebon',
    status: 'Berjalan',
    file_surat: 'surat_tugas_monev_pemuda.pdf'
  }
];

export const INITIAL_PELATIHAN_PEGAWAI: PelatihanPegawai[] = [
  {
    id_pelatihan: 'PLT-001',
    nama_pelatihan: 'Pelatihan Manajemen Fasilitas dan Keselamatan Sarana Olahraga Modern',
    id_pegawai: 'PGW-006',
    nama_pegawai: 'Dedi Kurniawan, ST',
    tanggal: '2025-11-12',
    tanggal_mulai: '2025-11-12',
    tanggal_selesai: '2025-11-15',
    jumlah_jam_jp: 32,
    nomor_sertifikat: 'SERT/KMP/2025/1102',
    penyelenggara: 'Kemenpora RI & PSSI Jabar',
    hasil: 'Lulus dengan predikat Sangat Baik (Sertifikasi Manajemen Stadion Madya)',
    sertifikat_url: 'sertifikat_manajemen_stadion.pdf',
    keterangan: 'Diterapkan untuk SOP pemeliharaan Stadion dan GOR Bima.'
  },
  {
    id_pelatihan: 'PLT-002',
    nama_pelatihan: 'Bimtek Pengelolaan Keuangan Daerah & SIPD RI',
    id_pegawai: 'PGW-003',
    nama_pegawai: 'Bambang Sugiarto, S.IP, M.Si',
    tanggal: '2025-10-05',
    tanggal_mulai: '2025-10-05',
    tanggal_selesai: '2025-10-07',
    jumlah_jam_jp: 24,
    nomor_sertifikat: 'BPKPD/BMT/2025/084',
    penyelenggara: 'BPKPD Kota Cirebon',
    hasil: 'Selesai & Kompeten',
    sertifikat_url: 'sertifikat_sipd_2025.pdf',
    keterangan: 'Mendukung integrasi pelaporan keuangan DISPORA.'
  }
];

// =========================================================================
// 3. DATA SEKRETARIAT - BMD (BARANG MILIK DAERAH)
// =========================================================================

export const INITIAL_BARANG_BMD: BarangBMD[] = [
  {
    id_bmd: 'BMD-001',
    kode_barang: '02.06.01.04.002',
    nama_barang: 'Bus Sedang Kontingen Atlet DISPORA (29 Kursi)',
    kategori: 'Kendaraan Dinas',
    merk_tipe: 'Mitsubishi Fuso FE 71 Bus',
    tahun_perolehan: 2021,
    nilai_perolehan: 680000000,
    lokasi: 'Garasi Pool Kendaraan DISPORA / Bima',
    penanggung_jawab: 'Dedi Kurniawan, ST (Unit Pelaksana)',
    kondisi: 'Baik',
    status: 'Digunakan',
    keterangan: 'Digunakan untuk mobilisasi atlet Popda dan Kejurda Kota Cirebon.'
  },
  {
    id_bmd: 'BMD-002',
    kode_barang: '01.01.11.02.001',
    nama_barang: 'Gedung Olahraga (GOR) Bima Kota Cirebon',
    kategori: 'Gedung & Bangunan',
    merk_tipe: 'Konstruksi Beton Bertulang & Baja Ringan',
    tahun_perolehan: 2012,
    nilai_perolehan: 8500000000,
    lokasi: 'Kompleks Olahraga Bima, Kec. Kesambi',
    penanggung_jawab: 'Unit Pelaksana Sarpras Olahraga',
    kondisi: 'Baik',
    status: 'Digunakan',
    keterangan: 'Kapasitas 2.500 penonton, dilengkapi lampu standar kejurda.'
  },
  {
    id_bmd: 'BMD-003',
    kode_barang: '01.01.11.02.002',
    nama_barang: 'Stadion Utama Madya Bima',
    kategori: 'Gedung & Bangunan',
    merk_tipe: 'Tribun Tertutup & Terbuka Kapasitas 15.000',
    tahun_perolehan: 2014,
    nilai_perolehan: 14200000000,
    lokasi: 'Kompleks Olahraga Bima, Kec. Kesambi',
    penanggung_jawab: 'Unit Pelaksana Sarpras Olahraga',
    kondisi: 'Cukup',
    status: 'Digunakan',
    keterangan: 'Rumput lapangan dalam pemeliharaan berkala.'
  },
  {
    id_bmd: 'BMD-004',
    kode_barang: '02.06.02.01.015',
    nama_barang: 'Set Digital Scoring Board LED Multi-Cabor',
    kategori: 'Peralatan & Mesin',
    merk_tipe: 'ScoreMaster Pro LED 3x2 M',
    tahun_perolehan: 2022,
    nilai_perolehan: 145000000,
    lokasi: 'GOR Bima Indoor',
    penanggung_jawab: 'Teknisi Sarpras Bima',
    kondisi: 'Baik',
    status: 'Digunakan',
    keterangan: 'Dapat digunakan untuk Basket, Futsal, Voli, dan Bulutangkis.'
  },
  {
    id_bmd: 'BMD-005',
    kode_barang: '02.08.01.01.008',
    nama_barang: 'Server Database Sistem Informasi DISPORA & UPS 5kVA',
    kategori: 'Elektronik & TI',
    merk_tipe: 'Dell PowerEdge T350 Xeon 16GB SSD',
    tahun_perolehan: 2023,
    nilai_perolehan: 58000000,
    lokasi: 'Ruang Data Server DISPORA Lt. 2',
    penanggung_jawab: 'Pranata Komputer / Tim IT',
    kondisi: 'Baik',
    status: 'Digunakan',
    keterangan: 'Hosting lokal basis data internal SIMAP DISPORA.'
  },
  {
    id_bmd: 'BMD-006',
    kode_barang: '02.06.01.04.019',
    nama_barang: 'Mesin Pemotong Rumput Dorong Stadion',
    kategori: 'Peralatan & Mesin',
    merk_tipe: 'Honda HRJ 216 4-Stroke',
    tahun_perolehan: 2020,
    nilai_perolehan: 18500000,
    lokasi: 'Gudang Workshop Stadion Bima',
    penanggung_jawab: 'Koordinator Lapangan',
    kondisi: 'Rusak Ringan',
    status: 'Tidak digunakan',
    keterangan: 'Perlu penggantian pisau pemotong dan servis karburator.'
  }
];

export const INITIAL_MUTASI_BMD: MutasiBMD[] = [
  {
    id_mutasi: 'MUT-2026-001',
    id_bmd: 'BMD-004',
    nama_barang: 'Set Digital Scoring Board LED Multi-Cabor',
    jenis_mutasi: 'Pemindahan',
    lokasi_lama: 'Gudang Inventaris Kantor DISPORA',
    lokasi_baru: 'GOR Bima Indoor Kesambi',
    pj_lama: 'Kasubag Umum & Kepegawaian',
    pj_baru: 'Kepala Unit Pelaksana Bima',
    tanggal: '2026-01-10',
    keterangan: 'Dipindahkan untuk mendukung turnamen kejuaraan antar pelajar Cirebon.'
  }
];

export const INITIAL_PEMELIHARAAN_BMD: PemeliharaanBMD[] = [
  {
    id_pemeliharaan: 'PMH-2026-001',
    id_bmd: 'BMD-001',
    nama_barang: 'Bus Sedang Kontingen Atlet DISPORA (29 Kursi)',
    jenis_pemeliharaan: 'Servis Berkala, Penggantian Oli & Uji KIR Kendaraan',
    tanggal: '2026-01-20',
    pelaksana: 'Bengkel Resmi Mitsubishi Cirebon & Dishub',
    biaya: 4800000,
    status: 'Selesai',
    hasil: 'KIR lulus dan bus prima untuk mengantar kontingen Jawa Barat.',
    dokumentasi: 'kwitansi_servis_bus_2026.jpg'
  },
  {
    id_pemeliharaan: 'PMH-2026-002',
    id_bmd: 'BMD-006',
    nama_barang: 'Mesin Pemotong Rumput Dorong Stadion',
    jenis_pemeliharaan: 'Servis karburator dan pengasahan set pisau baja',
    tanggal: '2026-02-10',
    pelaksana: 'CV Mekar Teknik Cirebon',
    biaya: 750000,
    status: 'Dikerjakan',
    hasil: 'Sedang dalam pengerjaan teknisi bengkel.',
    dokumentasi: 'spk_perbaikan_mesin_rumput.jpg'
  }
];

export const INITIAL_INVENTARISASI_BMD: InventarisasiBMD[] = [
  {
    id_inventaris: 'INV-2025-001',
    id_bmd: 'BMD-002',
    nama_barang: 'Gedung Olahraga (GOR) Bima Kota Cirebon',
    tanggal_pemeriksaan: '2025-12-22',
    petugas: 'Tim Sensus Aset BPKPD & DISPORA Cirebon',
    kondisi_aktual: 'Baik',
    hasil_pemeriksaan: 'Fisik gedung, kelistrikan, dan tribun dalam kondisi terawat sesuai KIB C.',
    keterangan: 'Telah terverifikasi kode barcode QR aset daerah.'
  },
  {
    id_inventaris: 'INV-2025-002',
    id_bmd: 'BMD-005',
    nama_barang: 'Server Database Sistem Informasi DISPORA & UPS 5kVA',
    tanggal_pemeriksaan: '2025-12-23',
    petugas: 'Pranata Komputer & Kasubag Umum',
    kondisi_aktual: 'Baik',
    hasil_pemeriksaan: 'Uptime 99.8%, baterai UPS sehat, suhu ruangan server terjaga.',
    keterangan: 'Sesuai dengan KIB E Aset Tetap Lainnya.'
  }
];

// =========================================================================
// 4. DATA SEKRETARIAT - PROGRAM & TARGET
// =========================================================================

export const INITIAL_PROGRAM_DISPORA: ProgramDispora[] = [
  {
    id_program: 'PRG-2026-01',
    kode_program: 'PRG.01',
    nama_program: 'Program Pemberdayaan dan Pengembangan Kapasitas Pemuda',
    tahun: 2026,
    penanggung_jawab: 'Bidang Kepemudaan',
    sasaran: 'Meningkatnya partisipasi aktif, kemandirian wirausaha, dan daya saing pemuda Kota Cirebon',
    deskripsi: 'Program terintegrasi untuk mencetak wirausaha muda, pemuda pelopor, dan penguatan organisasi kepemudaan berbasis 5 kecamatan.',
    indikator: 'Jumlah pemuda terlatih dan mandiri berwirausaha',
    target: 500,
    satuan: 'Pemuda',
    realisasi: 380,
    anggaran_pagu: 450000000,
    status: 'Berjalan',
    kegiatan_ids: ['KEG-2025-001', 'KEG-2025-003']
  },
  {
    id_program: 'PRG-2026-02',
    kode_program: 'PRG.02',
    nama_program: 'Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah',
    tahun: 2026,
    penanggung_jawab: 'Bidang Keolahragaan',
    sasaran: 'Meningkatnya torehan medali kejuaraan regional (Popda/Kejurda) serta pembinaan atlet usia dini',
    deskripsi: 'Program fasilitasi seleksi atlet, pelatda berkelanjutan, kompetisi cabor unggulan, dan standarisasi pelatih.',
    indikator: 'Jumlah atlet berprestasi dan cabor terakreditasi',
    target: 120,
    satuan: 'Atlet / Medali',
    realisasi: 94,
    anggaran_pagu: 520000000,
    status: 'Hampir tercapai',
    kegiatan_ids: ['KEG-2025-002', 'KEG-2025-004']
  },
  {
    id_program: 'PRG-2026-03',
    kode_program: 'PRG.03',
    nama_program: 'Program Pelayanan Penunjang Administrasi & Kepegawaian Perkantoran',
    tahun: 2026,
    penanggung_jawab: 'Sekretariat',
    sasaran: 'Terwujudnya tata kelola administrasi surat, kepegawaian, aset BMD, dan keuangan yang transparan dan akuntabel',
    deskripsi: 'Mencakup digitalisasi surat, monitoring capaian Renja, pemeliharaan sarpras kantor, dan peningkatan kapasitas SDM ASN.',
    indikator: 'Tingkat kepuasan layanan administrasi dan serapan anggaran',
    target: 95,
    satuan: 'Persen (%)',
    realisasi: 88,
    anggaran_pagu: 350000000,
    status: 'Berjalan',
    kegiatan_ids: []
  },
  {
    id_program: 'PRG-2026-04',
    kode_program: 'PRG.04',
    nama_program: 'Program Optimalisasi Pengelolaan Sarana Prasarana Olahraga Publik',
    tahun: 2026,
    penanggung_jawab: 'Unit Pelaksana',
    sasaran: 'Tersedianya sarana olahraga yang representatif, aman, dan mudah diakses masyarakat serta cabang olahraga',
    deskripsi: 'Peningkatan utilisasi GOR Bima, Stadion Bima, dan lapangan terbuka dengan penjadwalan digital anti bentrok.',
    indikator: 'Tingkat utilisasi sarpras dan kepatuhan jadwal peminjaman',
    target: 85,
    satuan: 'Persen (%)',
    realisasi: 82,
    anggaran_pagu: 280000000,
    status: 'Hampir tercapai',
    kegiatan_ids: []
  }
];

export const INITIAL_TARGET_PROGRAM: TargetProgram[] = [
  {
    id_target: 'TGT-01',
    id_program: 'PRG-2026-01',
    nama_program: 'Program Pemberdayaan dan Pengembangan Kapasitas Pemuda',
    indikator: 'Pemuda binaan wirausaha mandiri',
    target: 500,
    satuan: 'Pemuda',
    periode: 'Tahun 2026'
  },
  {
    id_target: 'TGT-02',
    id_program: 'PRG-2026-02',
    nama_program: 'Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah',
    indikator: 'Atlet berprestasi medali emas/perak di kejuaraan',
    target: 120,
    satuan: 'Medali',
    periode: 'Tahun 2026'
  }
];

// =========================================================================
// 5. DATA SEKRETARIAT - KEUANGAN & ANGGARAN
// =========================================================================

export const INITIAL_ANGGARAN_KEUANGAN: AnggaranKeuangan[] = [
  {
    id_anggaran: 'ANG-2026-01',
    kode_rekening: '5.1.02.01.01.0024',
    tahun: 2026,
    id_program: 'PRG-2026-01',
    nama_program: 'Program Pemberdayaan dan Pengembangan Kapasitas Pemuda',
    kegiatan: 'Pelatihan Kewirausahaan Pemuda Pesisir & Sentra Kreatif',
    sumber_dana: 'APBD Kota Cirebon',
    pagu: 350000000,
    realisasi: 285000000,
    keterangan: 'Serapan berjalan tahap II termin 1'
  },
  {
    id_anggaran: 'ANG-2026-02',
    kode_rekening: '5.1.02.02.01.0018',
    tahun: 2026,
    id_program: 'PRG-2026-02',
    nama_program: 'Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah',
    kegiatan: 'Fasilitasi Kontingen dan Seleksi Atlet Popda XIV Jawa Barat',
    sumber_dana: 'Bantuan Keuangan Provinsi',
    pagu: 780000000,
    realisasi: 650000000,
    keterangan: 'Pengadaan seragam kontingen, akomodasi, dan honor pelatih'
  },
  {
    id_anggaran: 'ANG-2026-03',
    kode_rekening: '5.2.02.05.01.0003',
    tahun: 2026,
    id_program: 'PRG-2026-04',
    nama_program: 'Program Optimalisasi Pengelolaan Sarana Prasarana Olahraga Publik',
    kegiatan: 'Pemeliharaan Rutin Rumput Stadion Bima & Sound System GOR Bima',
    sumber_dana: 'APBD Kota Cirebon',
    pagu: 220000000,
    realisasi: 165000000,
    keterangan: 'Pekerjaan berkala semester I telah terverifikasi'
  },
  {
    id_anggaran: 'ANG-2026-04',
    kode_rekening: '5.1.02.01.01.0001',
    tahun: 2026,
    id_program: 'PRG-2026-03',
    nama_program: 'Program Pelayanan Penunjang Administrasi & Kepegawaian Perkantoran',
    kegiatan: 'Pengadaan ATK, Layanan TI SIMAP, dan Operasional Perkantoran',
    sumber_dana: 'APBD Kota Cirebon',
    pagu: 180000000,
    realisasi: 142000000,
    keterangan: 'Realisasi operasional dinas berjalan lancar'
  }
];

export const INITIAL_REALISASI_KEUANGAN: RealisasiKeuangan[] = [
  {
    id_realisasi: 'RLS-2026-001',
    id_anggaran: 'ANG-2026-01',
    nama_program: 'Program Pemberdayaan dan Pengembangan Kapasitas Pemuda',
    kegiatan: 'Pelatihan Kewirausahaan Pemuda Pesisir & Sentra Kreatif',
    tanggal: '2026-01-28',
    nilai_realisasi: 145000000,
    keterangan: 'Pencairan tahap I untuk narasumber, modul, dan konsumsi peserta 100 orang.',
    dokumen: 'SP2D_0142_BJB_2026.pdf'
  },
  {
    id_realisasi: 'RLS-2026-002',
    id_anggaran: 'ANG-2026-01',
    nama_program: 'Program Pemberdayaan dan Pengembangan Kapasitas Pemuda',
    kegiatan: 'Pelatihan Kewirausahaan Pemuda Pesisir & Sentra Kreatif',
    tanggal: '2026-02-15',
    nilai_realisasi: 140000000,
    keterangan: 'Pencairan tahap II perlengkapan praktek usaha dan starter kit bisnis.',
    dokumen: 'SP2D_0219_BJB_2026.pdf'
  },
  {
    id_realisasi: 'RLS-2026-003',
    id_anggaran: 'ANG-2026-02',
    nama_program: 'Program Pembinaan dan Peningkatan Prestasi Olahraga Daerah',
    kegiatan: 'Fasilitasi Kontingen dan Seleksi Atlet Popda XIV Jawa Barat',
    tanggal: '2026-02-05',
    nilai_realisasi: 650000000,
    keterangan: 'Uang saku atlet, pelatih, perlengkapan tanding atletik, basket, silat.',
    dokumen: 'SP2D_0188_BJB_2026.pdf'
  },
  {
    id_realisasi: 'RLS-2026-004',
    id_anggaran: 'ANG-2026-03',
    nama_program: 'Program Optimalisasi Pengelolaan Sarana Prasarana Olahraga Publik',
    kegiatan: 'Pemeliharaan Rutin Rumput Stadion Bima & Sound System GOR Bima',
    tanggal: '2026-02-12',
    nilai_realisasi: 165000000,
    keterangan: 'Pembayaran termin pekerjaan pemupukan rumput stadion dan servis lighting GOR.',
    dokumen: 'SP2D_0204_BJB_2026.pdf'
  }
];

// =========================================================================
// 6. DATA UNIT PELAKSANA (SARANA PRASARANA OLAHRAGA)
// =========================================================================

export const INITIAL_SARANA_PRASARANA: SaranaPrasarana[] = [
  {
    id_sarana: 'SAR-001',
    nama_fasilitas: 'Gedung Olahraga (GOR) Bima Utama',
    jenis_fasilitas: 'GOR',
    tipe: 'Indoor',
    lokasi: 'Kawasan Olahraga Bima, Jl. Brigjen Dharsono By Pass',
    kecamatan: 'Kesambi',
    kapasitas: 2500,
    tarif_per_jam: 150000,
    fasilitas_pendukung: 'Lantai kayu parquet, scoring board LED, ruang ganti ber-AC, toilet VIP',
    kondisi: 'Baik',
    status: 'Tersedia',
    penanggung_jawab: 'Dedi Kurniawan, ST (Unit Pelaksana)',
    keterangan: 'Lantai kayu parquet standar nasional, scoring board digital, ruang ganti ber-AC.',
    dokumentasi_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80'
  },
  {
    id_sarana: 'SAR-002',
    nama_fasilitas: 'Stadion Utama Madya Bima',
    jenis_fasilitas: 'Stadion',
    tipe: 'Outdoor',
    lokasi: 'Kawasan Olahraga Bima, Jl. Brigjen Dharsono By Pass',
    kecamatan: 'Kesambi',
    kapasitas: 15000,
    tarif_per_jam: 300000,
    fasilitas_pendukung: 'Rumput Zoysia Matrella, lintasan atletik 8 line, tribun barat beratap, lampu sorot',
    kondisi: 'Cukup',
    status: 'Dalam Pemeliharaan',
    penanggung_jawab: 'Dedi Kurniawan, ST (Unit Pelaksana)',
    keterangan: 'Lapangan sepak bola ukuran standar FIFA dan lintasan lari sintetis 8 lintasan.',
    dokumentasi_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80'
  },
  {
    id_sarana: 'SAR-003',
    nama_fasilitas: 'Lapangan Tenis Outdoor Kebonbaru',
    jenis_fasilitas: 'Lapangan',
    tipe: 'Outdoor',
    lokasi: 'Jl. Siliwangi No. 12, Kel. Kebonbaru',
    kecamatan: 'Kejaksan',
    kapasitas: 300,
    tarif_per_jam: 50000,
    fasilitas_pendukung: '2 line court flexi-pave, penerangan lampu LED malam hari, gazebo istirahat',
    kondisi: 'Baik',
    status: 'Tersedia',
    penanggung_jawab: 'Koordinator Lapangan Kejaksan',
    keterangan: '2 line court flexi-pave, penerangan lampu LED malam hari.',
    dokumentasi_url: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&auto=format&fit=crop&q=80'
  },
  {
    id_sarana: 'SAR-004',
    nama_fasilitas: 'Hall Bulutangkis Bima Cirebon',
    jenis_fasilitas: 'Ruang Olahraga',
    tipe: 'Indoor',
    lokasi: 'Kawasan Olahraga Bima Samping GOR Utama',
    kecamatan: 'Kesambi',
    kapasitas: 600,
    tarif_per_jam: 75000,
    fasilitas_pendukung: '4 lapangan karpet vinyl PBSI, lampu anti-glare, shower air bersih, kantin',
    kondisi: 'Baik',
    status: 'Tersedia',
    penanggung_jawab: 'Koordinator PBSI / Unit Pelaksana',
    keterangan: '4 lapangan karpet vinyl standar PBSI dengan pencahayaan anti-glare.',
    dokumentasi_url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=80'
  },
  {
    id_sarana: 'SAR-005',
    nama_fasilitas: 'Lapangan Sepak Bola & Atletik Kesambi',
    jenis_fasilitas: 'Lapangan',
    tipe: 'Outdoor',
    lokasi: 'Jl. Drajat, Kel. Drajat',
    kecamatan: 'Kesambi',
    kapasitas: 1200,
    tarif_per_jam: 60000,
    fasilitas_pendukung: 'Gawang standar, bangku cadangan pemain, toilet umum, pagar keliling',
    kondisi: 'Cukup',
    status: 'Tersedia',
    penanggung_jawab: 'Unit Pelaksana Lapangan Kesambi',
    keterangan: 'Digunakan rutin oleh SSB lokal dan kompetisi tingkat kelurahan/kecamatan.',
    dokumentasi_url: 'https://images.unsplash.com/photo-1529900245534-47fbf8221565?w=600&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_PEMINJAMAN_SARANA: PeminjamanSarana[] = [
  {
    id_peminjaman: 'PMJ-2026-001',
    id_sarana: 'SAR-001',
    nama_sarana: 'Gedung Olahraga (GOR) Bima Utama',
    nama_pemohon: 'Hendrik Pratama, S.Pd',
    instansi_organisasi: 'Pengcab Perbasi Kota Cirebon',
    kontak: '0812-8877-6655',
    tanggal: '2026-03-14',
    jam_mulai: '08:00',
    jam_selesai: '17:00',
    keperluan: 'Kejuaraan Bola Basket Antar Pelajar SMP & SMA Se-Ciayumajakuning 2026',
    jumlah_peserta: 450,
    biaya_sewa: 1350000,
    id_kegiatan_ref: 'KEG-2025-002',
    dokumen_pendukung: 'proposal_kejurda_basket_2026.pdf',
    keterangan: 'Telah diverifikasi sesuai kalender olahraga Perbasi & bebas konflik jadwal.',
    status: 'Disetujui',
    verified_by: 'Dedi Kurniawan, ST (Ka. Unit Pelaksana)',
    verified_at: '2026-02-18 10:00:00',
    verification_note: 'Disetujui. Panitia wajib menjaga kebersihan tribun dan mematuhi batas jam sewa.',
    created_at: '2026-02-15 08:30:00'
  },
  {
    id_peminjaman: 'PMJ-2026-002',
    id_sarana: 'SAR-004',
    nama_sarana: 'Hall Bulutangkis Bima Cirebon',
    nama_pemohon: 'Agus Subagja',
    instansi_organisasi: 'PB Cirebon Sejahtera Mandiri',
    kontak: '0857-1234-9876',
    tanggal: '2026-03-15',
    jam_mulai: '13:00',
    jam_selesai: '18:00',
    keperluan: 'Turnamen Internal Bulutangkis Komunitas Ganda Putra & Campuran',
    jumlah_peserta: 80,
    biaya_sewa: 375000,
    dokumen_pendukung: 'surat_permohonan_pb_sejahtera.pdf',
    keterangan: 'Memerlukan 4 lapangan karpet.',
    status: 'Diverifikasi',
    verified_by: 'Bambang Sugiarto, S.IP',
    verified_at: '2026-02-20 14:15:00',
    verification_note: 'Dokumen lengkap, menunggu konfirmasi teknis ketersediaan genset backup.',
    created_at: '2026-02-19 11:20:00'
  },
  {
    id_peminjaman: 'PMJ-2026-003',
    id_sarana: 'SAR-003',
    nama_sarana: 'Lapangan Tenis Outdoor Kebonbaru',
    nama_pemohon: 'dr. Satria Wibowo',
    instansi_organisasi: 'Klub Tenis Bhayangkara Cirebon',
    kontak: '0813-2244-6688',
    tanggal: '2026-03-20',
    jam_mulai: '07:00',
    jam_selesai: '11:00',
    keperluan: 'Latihan Bersama Atlet Senior & Seleksi Regu Veteran',
    jumlah_peserta: 25,
    biaya_sewa: 200000,
    status: 'Dijadwalkan',
    verified_by: 'Dedi Kurniawan, ST',
    verified_at: '2026-02-21 09:00:00',
    verification_note: 'Jadwal telah terkunci di kalender lapangan tenis.',
    created_at: '2026-02-20 15:45:00'
  },
  {
    id_peminjaman: 'PMJ-2026-004',
    id_sarana: 'SAR-001',
    nama_sarana: 'Gedung Olahraga (GOR) Bima Utama',
    nama_pemohon: 'Lukman Hakim',
    instansi_organisasi: 'Asosiasi Futsal Kota (AFK) Cirebon',
    kontak: '0821-4455-6677',
    tanggal: '2026-03-14',
    jam_mulai: '09:00',
    jam_selesai: '14:00',
    keperluan: 'Uji Tanding Tim Futsal Pra-Porprov Cirebon vs Indramayu',
    jumlah_peserta: 60,
    biaya_sewa: 750000,
    status: 'Ditolak',
    verified_by: 'Dedi Kurniawan, ST',
    verified_at: '2026-02-19 16:30:00',
    verification_note: 'Jadwal bertabrakan (bentrok) dengan Kejuaraan Bola Basket Perbasi pada tanggal & jam yang sama.',
    created_at: '2026-02-18 14:00:00'
  },
  {
    id_peminjaman: 'PMJ-2026-005',
    id_sarana: 'SAR-005',
    nama_sarana: 'Lapangan Sepak Bola & Atletik Kesambi',
    nama_pemohon: 'Wahyu Nugraha, S.Pd',
    instansi_organisasi: 'SSB Kesambi Pratama Junior',
    kontak: '0878-9988-7766',
    tanggal: '2026-03-22',
    jam_mulai: '07:30',
    jam_selesai: '11:30',
    keperluan: 'Festival Sepak Bola Usia Dini U-12 Cirebon',
    jumlah_peserta: 180,
    biaya_sewa: 240000,
    status: 'Diajukan',
    created_at: '2026-02-22 10:10:00'
  }
];

export const INITIAL_PEMELIHARAAN_SARANA: PemeliharaanSarana[] = [
  {
    id_pemeliharaan: 'PMS-2026-001',
    id_sarana: 'SAR-002',
    nama_sarana: 'Stadion Utama Madya Bima',
    jenis_kerusakan: 'Aerasi dan pembenahan drainase rumput lapangan tengah stadion',
    jenis_perawatan: 'Aerasi dan pembenahan drainase rumput lapangan tengah stadion',
    tanggal_laporan: '2026-02-01',
    tanggal_mulai: '2026-02-01',
    pelaksana: 'CV Agro Rumput Nusantara',
    biaya: 18500000,
    catatan: 'Termasuk penaburan pupuk organik & pasir silika',
    tindakan: 'Penaburan pasir silika, pemupukan organik rumput jenis Zoysia Matrella, dan perbaikan sprinkle air otomatis.',
    status: 'Diproses',
    tanggal_selesai: '2026-03-10',
    dokumentasi: 'pemeliharaan_rumput_bima.jpg'
  },
  {
    id_pemeliharaan: 'PMS-2026-002',
    id_sarana: 'SAR-001',
    nama_sarana: 'Gedung Olahraga (GOR) Bima Utama',
    jenis_kerusakan: 'Penggantian 4 unit lampu sorot LED 400W tribun timur',
    jenis_perawatan: 'Penggantian 4 unit lampu sorot LED 400W tribun timur',
    tanggal_laporan: '2026-01-14',
    tanggal_mulai: '2026-01-14',
    pelaksana: 'PT Cipta Mandiri Listrik',
    biaya: 7200000,
    catatan: 'Penggantian armature & instalasi kabel tahan panas',
    tindakan: 'Pemasangan lampu Philips Highbay 400W dan pengecekan MCB panel distribusi.',
    status: 'Selesai',
    tanggal_selesai: '2026-01-18',
    dokumentasi: 'lampu_gor_bima_selesai.jpg'
  }
];
