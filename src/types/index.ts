export type UserRole = 'admin' | 'pimpinan';
export type AppRole = UserRole;

export interface User {
  id_admin: string;
  nama: string;
  username: string;
  email: string;
  role: UserRole;
  nip?: string;
  jabatan: string;
  avatar_url?: string;
  created_at: string;
}

export type KecamatanKotaCirebon = 
  | 'Kejaksan' 
  | 'Kesambi' 
  | 'Lemahwungkuk' 
  | 'Harjamukti' 
  | 'Pekalipan';

export interface Lokasi {
  id_lokasi: string;
  nama_lokasi: string;
  alamat: string;
  kecamatan: KecamatanKotaCirebon;
  latitude: number;
  longitude: number;
}

export interface Bidang {
  id_bidang: string;
  nama_bidang: string;
  deskripsi: string;
}

export interface KategoriKegiatan {
  id_kategori: string;
  id_bidang: string;
  nama_kategori: string;
  deskripsi: string;
}

export interface CabangOlahraga {
  id_cabor: string;
  nama_cabor: string;
  kategori_olahraga: 'Permainan' | 'Bela Diri' | 'Terukur' | 'Akurasi' | 'Lainnya';
  induk_organisasi: string;
}

export type StatusKeaktifan = 'Aktif' | 'Non-Aktif' | 'Cukup Aktif';
export type KelompokUsia = '16-18 Tahun' | '19-24 Tahun' | '25-30 Tahun';
export type JenisKelamin = 'L' | 'P';
export type BidangMinat = 
  | 'Kewirausahaan' 
  | 'Seni & Budaya' 
  | 'Teknologi & Inovasi' 
  | 'Sosial & Relawan' 
  | 'Kepemimpinan & Organisasi' 
  | 'Olahraga' 
  | 'Keagamaan' 
  | 'Lingkungan Hidup';

export interface Pemuda {
  id_pemuda: string;
  kode_registrasi: string;
  nama_inisial: string; // Anonymous/safe naming, no sensitive personal data
  kecamatan: KecamatanKotaCirebon;
  kelurahan: string;
  kelompok_usia: KelompokUsia;
  jenis_kelamin: JenisKelamin;
  status_aktif: StatusKeaktifan;
  bidang_minat: BidangMinat;
  organisasi_komunitas: string;
  status_prestasi: 'Pernah Berprestasi' | 'Belum';
  created_at: string;
}

export type TingkatPrestasi = 'Kecamatan' | 'Kota' | 'Provinsi' | 'Nasional' | 'Internasional';

export interface Prestasi {
  id_prestasi: string;
  id_pemuda?: string;
  nama_atlet_pemuda: string;
  kecamatan: KecamatanKotaCirebon;
  bidang: 'Olahraga' | 'Kepemudaan' | 'Kewirausahaan' | 'Seni Budaya' | 'Teknologi';
  nama_prestasi: string;
  kejuaraan_event: string;
  tingkat: TingkatPrestasi;
  peringkat: 'Juara 1' | 'Juara 2' | 'Juara 3' | 'Medali Emas' | 'Medali Perak' | 'Medali Perunggu' | 'Harapan' | 'Finalis';
  tahun: number;
  cabor_or_kategori?: string;
  keterangan: string;
}

export type StatusKegiatan = 'Terlaksana' | 'Sedang Berjalan' | 'Direncanakan' | 'Dibatalkan';

export type BidangInduk =
  | 'Sekretariat'
  | 'Bidang Kepemudaan'
  | 'Bidang Keolahragaan'
  | 'Unit Pelaksana';

export type KlasifikasiSekretariat =
  | 'Umum'
  | 'Kepegawaian'
  | 'BMD'
  | 'Program'
  | 'Keuangan';

export type KategoriBidangKepemudaan =
  | 'Pemberdayaan dan Pengembangan Pemuda'
  | 'Pemberdayaan dan Organisasi Keolahragaan'
  | 'Pengembangan Kapasitas dan Kepramukaan';

export type JenisLokasi = 'Dalam Kota' | 'Luar Kota';

export interface Kegiatan {
  bidang_kegiatan?: string;
  id_kegiatan: string;
  nama_kegiatan: string;
  bidang_utama: 'Kepemudaan' | 'Keolahragaan';
  kategori: string;
  id_cabor?: string;
  nama_cabor?: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  lokasi: string;
  kecamatan: KecamatanKotaCirebon;
  jumlah_peserta: number;
  jumlah_peserta_pemuda: number;
  jumlah_peserta_perempuan?: number;
  jumlah_peserta_laki_laki?: number;
  jumlah_atlet?: number;
  jumlah_atlet_perempuan?: number;
  jumlah_atlet_laki_laki?: number;
  kategori_event?: string;
  status_kegiatan: StatusKegiatan;
  hasil_kegiatan: string;
  anggaran_sumber?: string;
  keterangan: string;
  penanggung_jawab: string;
  created_at: string;

  // Revisi Modul Penginputan SIMAP DISPORA
  bidang_induk?: BidangInduk;
  klasifikasi_pilar?: string;
  kategori_bentuk_kegiatan?: string; // Input manual/teks bebas
  jenis_lokasi?: JenisLokasi;
  lokasi_spesifik?: string; // Input alamat manual jika Luar Kota
  usia_responden?: number; // Menggantikan Usia Pemuda
  waktu_input?: string; // Format Waktu Input YYYY-MM-DD HH:mm
  user_input?: string; // Nama user yang menginput
}

export interface KegiatanOlahraga {
  id_kegiatan_olahraga: string;
  nama_kegiatan: string;
  cabor: string;
  kategori_event: 'Kejuaraan Kota' | 'Pembinaan Atlet' | 'Pekan Olahraga' | 'Turnamen Terbuka' | 'Festival Olahraga';
  kecamatan: KecamatanKotaCirebon;
  lokasi: string;
  tanggal: string;
  jumlah_peserta: number;
  jumlah_peserta_perempuan: number;
  jumlah_peserta_laki_laki: number;
  jumlah_peserta_pemuda: number;
  jumlah_atlet: number;
  jumlah_atlet_perempuan: number;
  jumlah_atlet_laki_laki: number;
  tingkat_kegiatan: 'Kecamatan' | 'Kota' | 'Provinsi' | 'Nasional';
  hasil_prestasi: string;
  status: StatusKegiatan;
  keterangan: string;
}

export interface MonevRecord {
  id_monev: string;
  periode: string; // e.g., '2025-S1', '2025-S2', '2026-S1'
  tahun: number;
  semester: 'Semester 1' | 'Semester 2';
  kecamatan: KecamatanKotaCirebon;
  jumlah_pemuda_terdata: number;
  jumlah_pemuda_aktif: number;
  jumlah_pemuda_berprestasi: number;
  jumlah_organisasi?: number;
  bidang_minat_dominan: BidangMinat;
  jumlah_kegiatan?: number;
  tingkat_keaktifan_pct: number; // calculated: (aktif / terdata) * 100
  temuan_lapangan: string;
  rekomendasi?: string;
  rekomendasi_kebijakan?: string;
  catatan?: string;
  petugas_monev: string;
  created_at?: string;
}

export type Monev = MonevRecord;

export interface Dokumentasi {
  id_dokumentasi: string;
  id_kegiatan?: string;
  nama_kegiatan_ref: string;
  tipe_file: 'image/jpeg' | 'image/png' | 'application/pdf';
  nama_file: string;
  path_file: string;
  ukuran_kb: number;
  caption: string;
  kategori: 'Kegiatan Pemuda' | 'Kejuaraan Olahraga' | 'Monev Lapangan' | 'Penyerahan Penghargaan';
  uploaded_by: string;
  uploaded_at: string;
}

export interface Laporan {
  id_laporan: string;
  nomor_surat: string;
  judul_laporan: string;
  jenis_laporan: 'Monev Semesteran' | 'Statistik Tahunan' | 'Evaluasi Cabor' | 'Rekapitulasi Wilayah';
  periode: string;
  tahun: number;
  kecamatan?: KecamatanKotaCirebon | 'Semua Kecamatan';
  dibuat_oleh: string;
  tanggal_generate: string;
  status: 'Final' | 'Draft' | 'Diverifikasi';
}

export interface LogAktivitas {
  id_log: string;
  id_admin: string;
  nama_admin: string;
  role: UserRole;
  aktivitas: 'INSERT' | 'UPDATE' | 'DELETE' | 'EXPORT' | 'LOGIN' | 'GENERATE_REPORT';
  tabel_target: string;
  id_target?: string;
  deskripsi: string;
  waktu: string;
  ip_address: string;
}

export interface WilayahThresholdConfig {
  keaktifanTinggi: number; // e.g. >= 65%
  keaktifanSedang: number; // e.g. 50% - 64.9%
  partisipasiTinggi: number; // e.g. >= 70%
  partisipasiSedang: number; // e.g. 50% - 69.9%
}

// =========================================================================
// SEKRETARIAT DATA TYPES
// =========================================================================

// 1. UMUM
export type SifatSurat = 'Biasa' | 'Penting' | 'Rahasia' | 'Segera';
export type StatusSuratMasuk = 'Diterima' | 'Didisposisi' | 'Diproses' | 'Selesai';
export type StatusSuratKeluar = 'Konsep' | 'Persetujuan' | 'Terkirim';
export type StatusDisposisi = 'Belum ditindaklanjuti' | 'Diproses' | 'Selesai';
export type KategoriDokumenUmum = 'Surat' | 'Undangan' | 'Disposisi' | 'Notulen' | 'Berita Acara' | 'Dokumen Lain';

export interface SuratMasuk {
  id_surat: string;
  nomor_surat: string;
  tanggal_surat: string;
  tanggal_terima: string;
  pengirim: string;
  perihal: string;
  sifat_surat?: SifatSurat;
  sifat?: string;
  kategori?: string;
  disposisi_kepada?: string;
  isi_disposisi?: string;
  tujuan_disposisi?: string;
  status: StatusSuratMasuk | string;
  file_surat?: string;
  keterangan?: string;
  created_at?: string;
}

export interface SuratKeluar {
  id_surat: string;
  nomor_surat: string;
  tanggal: string;
  tujuan: string;
  perihal: string;
  penanggung_jawab: string;
  status: StatusSuratKeluar;
  file_surat?: string;
  keterangan?: string;
  created_at?: string;
}

export interface Disposisi {
  id_disposisi: string;
  id_surat: string;
  nomor_surat_ref: string;
  perihal_ref: string;
  dari: string;
  ditujukan_kepada: string;
  instruksi: string;
  tanggal_disposisi: string;
  deadline: string;
  status: StatusDisposisi;
  catatan?: string;
}

export interface AgendaAdministrasi {
  id_agenda: string;
  nama_agenda: string;
  jenis_agenda: 'Rapat Internal' | 'Rakor Lintas Sektor' | 'Audiensi' | 'Upacara / Apel' | 'Bimtek';
  tanggal: string;
  waktu: string;
  lokasi: string;
  penanggung_jawab: string;
  status: 'Direncanakan' | 'Berjalan' | 'Selesai' | 'Dibatalkan';
  keterangan?: string;
}

export interface DokumenUmum {
  id_dokumen: string;
  judul: string;
  kategori: KategoriDokumenUmum;
  nomor_dokumen: string;
  tanggal: string;
  file_nama: string;
  ukuran_kb: number;
  uploaded_by: string;
  keterangan?: string;
}

// 2. KEPEGAWAIAN
export type UnitKerjaPegawai = 'Sekretariat' | 'Bidang Kepemudaan' | 'Bidang Keolahragaan' | 'Unit Pelaksana';
export const STATUS_KEPEGAWAIAN_OPTIONS = ['PNS', 'P3KPW', 'PJLP'] as const;
export type StatusKepegawaian = typeof STATUS_KEPEGAWAIAN_OPTIONS[number];
export type StatusCuti = 'Diajukan' | 'Diproses' | 'Disetujui' | 'Ditolak' | 'Selesai';

export interface Pegawai {
  id_pegawai: string;
  nip: string;
  nama: string;
  jabatan: string;
  unit_kerja?: UnitKerjaPegawai;
  bidang?: string;
  sub_bidang?: string;
  pangkat_golongan?: string;
  status_kepegawaian: StatusKepegawaian | string;
  tahun_masuk?: number;
  tanggal_masuk?: string;
  no_hp?: string;
  email?: string;
  keterangan?: string;
}

export interface CutiIzin {
  id_cuti: string;
  id_pegawai: string;
  nama_pegawai: string;
  jenis: 'Cuti Tahunan' | 'Cuti Sakit' | 'Cuti Alasan Penting' | 'Cuti Melahirkan' | 'Cuti Besar' | 'Izin Dinas' | 'Izin Tidak Masuk Kerja';
  tanggal_mulai: string;
  tanggal_selesai: string;
  lama_hari: number;
  alasan: string;
  status: StatusCuti;
  file_pendukung?: string;
  verified_by?: string;
  verified_at?: string;
}

export interface SuratTugas {
  id_surat_tugas: string;
  nomor_surat: string;
  tanggal?: string;
  tanggal_mulai?: string;
  tanggal_selesai?: string;
  pegawai_ids?: string[];
  nama_pegawai_list?: string[];
  pegawai_ditugaskan?: string[];
  tujuan: string;
  kegiatan?: string;
  maksud_tugas?: string;
  lokasi?: string;
  anggaran_pembebanan?: string;
  status: 'Berjalan' | 'Selesai' | 'Dibatalkan';
  file_surat?: string;
}

export interface PelatihanPegawai {
  id_pelatihan: string;
  nama_pelatihan: string;
  id_pegawai: string;
  nama_pegawai: string;
  tanggal?: string;
  tanggal_mulai?: string;
  tanggal_selesai?: string;
  jumlah_jam_jp?: number;
  nomor_sertifikat?: string;
  penyelenggara: string;
  hasil: string;
  sertifikat_url?: string;
  keterangan?: string;
}

// 3. BMD (BARANG MILIK DAERAH)
export type KondisiBMD = 'Baik' | 'Cukup' | 'Rusak Ringan' | 'Rusak Berat';
export type StatusBMD = 'Digunakan' | 'Tersimpan' | 'Dipindahkan' | 'Tidak digunakan';
export type JenisMutasiBMD = 'Pemindahan' | 'Perubahan penanggung jawab' | 'Penerimaan' | 'Penghapusan';

export interface BarangBMD {
  id_bmd: string;
  nup?: string;
  kode_barang: string;
  nama_barang: string;
  kategori: 'Tanah' | 'Peralatan & Mesin' | 'Gedung & Bangunan' | 'Jalan, Irigasi & Jaringan' | 'Aset Tetap Lainnya' | 'Kendaraan Dinas' | 'Elektronik & TI' | 'Sarana Olahraga';
  merk_tipe: string;
  tahun_perolehan: number;
  nilai_perolehan: number;
  lokasi: string;
  penanggung_jawab: string;
  kondisi: KondisiBMD;
  status: StatusBMD;
  keterangan?: string;
}

export interface MutasiBMD {
  id_mutasi: string;
  id_bmd: string;
  nama_barang: string;
  jenis_mutasi: JenisMutasiBMD;
  lokasi_lama: string;
  lokasi_baru: string;
  pj_lama: string;
  pj_baru: string;
  tanggal: string;
  keterangan?: string;
}

export interface PemeliharaanBMD {
  id_pemeliharaan: string;
  id_bmd: string;
  nama_barang: string;
  jenis_pemeliharaan: string;
  tanggal: string;
  pelaksana: string;
  biaya: number;
  status: 'Diajukan' | 'Dikerjakan' | 'Selesai';
  hasil: string;
  dokumentasi?: string;
}

export interface InventarisasiBMD {
  id_inventaris: string;
  id_bmd: string;
  nama_barang: string;
  tanggal_pemeriksaan: string;
  petugas: string;
  kondisi_aktual: KondisiBMD;
  hasil_pemeriksaan: string;
  keterangan?: string;
}

// 4. PROGRAM & TARGET
export type StatusCapaianProgram = 'Belum dimulai' | 'Berjalan' | 'Hampir tercapai' | 'Tercapai' | 'Terlambat';

export interface ProgramDispora {
  id_program: string;
  kode_program?: string;
  nama_program: string;
  tahun: number;
  penanggung_jawab: string;
  sasaran: string;
  deskripsi: string;
  indikator: string;
  target: number;
  satuan: string;
  realisasi: number;
  status: StatusCapaianProgram;
  anggaran_pagu?: number;
  kegiatan_ids?: string[]; // IDs of linked kegiatan
  indikator_kinerja?: string;
  target_kinerja?: string;
  capaian_persen?: number;
}

export interface TargetProgram {
  id_target: string;
  id_program: string;
  nama_program: string;
  indikator: string;
  target: number;
  satuan: string;
  periode: string;
}

// 5. KEUANGAN & ANGGARAN
export interface AnggaranKeuangan {
  id_anggaran: string;
  kode_rekening?: string;
  tahun: number;
  id_program: string;
  nama_program: string;
  kegiatan: string;
  sumber_dana: 'APBD Kota Cirebon' | 'Bantuan Keuangan Provinsi' | 'DAK' | 'Lainnya';
  pagu: number;
  realisasi: number;
  keterangan?: string;
}

export interface RealisasiKeuangan {
  id_realisasi: string;
  id_anggaran: string;
  nama_program: string;
  kegiatan: string;
  tanggal: string;
  nilai_realisasi: number;
  keterangan: string;
  dokumen?: string;
  nomor_sp2d?: string;
  penerima?: string;
}

// =========================================================================
// UNIT PELAKSANA DATA TYPES
// =========================================================================

export type JenisFasilitas = 'GOR' | 'Lapangan' | 'Stadion' | 'Ruang Olahraga' | 'Fasilitas Pendukung';
export type KondisiFasilitas = 'Baik' | 'Cukup' | 'Rusak Ringan' | 'Rusak Berat';
export type StatusFasilitas = 'Tersedia' | 'Digunakan' | 'Dalam Pemeliharaan' | 'Tidak Tersedia';
export type StatusPeminjaman = 
  | 'Diajukan' 
  | 'Diverifikasi' 
  | 'Disetujui' 
  | 'Ditolak' 
  | 'Dijadwalkan' 
  | 'Berlangsung' 
  | 'Selesai' 
  | 'Dibatalkan';

export interface SaranaPrasarana {
  id_sarana: string;
  nama_fasilitas: string;
  jenis_fasilitas?: JenisFasilitas;
  tipe?: 'Outdoor' | 'Indoor' | string;
  lokasi: string;
  kecamatan?: KecamatanKotaCirebon | string;
  kapasitas: number;
  kondisi: KondisiFasilitas | string;
  status: StatusFasilitas | string;
  tarif_per_jam?: number;
  fasilitas_pendukung?: string;
  penanggung_jawab: string;
  kontak_pj?: string;
  keterangan?: string;
  dokumentasi_url?: string;
}

export interface TariffSnapshot {
  status: string;
  total: number;
  base_amount: number;
  units: number;
  unit_label: string;
  rule: { id: string; version: string; service: string; category: string; source: { regulation: string } };
  sessions: Array<{date: string; start: string; end: string}>;
}

export interface PeminjamanSarana {
  tariff_rule_id?: string;
  tariff_version?: string;
  tariff_snapshot?: TariffSnapshot | null;
  usage?: { sessions: Array<{date: string; start: string; end: string}>; courts?: number; ticket_people?: number; periods?: number };

  id_peminjaman: string;
  id_sarana: string;
  nama_sarana: string;
  nama_pemohon: string;
  instansi_organisasi?: string;
  instansi?: string;
  kontak?: string;
  no_kontak?: string;
  tanggal: string;
  jam_mulai: string;
  jam_selesai: string;
  keperluan?: string;
  tujuan_penggunaan?: string;
  jumlah_peserta: number;
  biaya_sewa?: number;
  booking_status?: 'WAITING_PAYMENT' | 'WAITING_VERIFICATION' | 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
  payment_status?: 'UNPAID' | 'PENDING' | 'PAID' | 'VERIFIED' | 'FAILED' | 'EXPIRED';
  payment_method?: string;
  payment_reference?: string;
  has_payment_proof?: boolean;
  dokumen_pendukung?: Array<{ name: string; download_index?: number }> | string;
  id_kegiatan_ref?: string;
  keterangan?: string;
  status: StatusPeminjaman | string;
  verified_by?: string;
  verified_at?: string;
  verification_note?: string;
  catatan_admin?: string;
  created_at?: string;
  /** Integrasi SISAPOR: field tambahan dari portal publik */
  sisapor_code?: string;       // Kode pengajuan dari SISAPOR, misal "BUDI-LAPANGAN TENIS-16/09/2026"
  sumber?: 'SISAPOR' | 'SIMAP'; // Asal pengajuan
  sisapor_hp?: string;          // No HP pemohon dari SISAPOR
  sisapor_keperluan?: string;   // Keperluan kegiatan dari SISAPOR
  sisapor_dokumen?: string;     // Nama file dokumen yang dilampirkan di SISAPOR
}

export interface PemeliharaanSarana {
  id_pemeliharaan: string;
  id_sarana: string;
  nama_sarana: string;
  jenis_kerusakan?: string;
  jenis_perawatan?: string;
  tanggal_laporan?: string;
  tanggal_lapor?: string;
  tanggal_mulai?: string;
  tindakan?: string;
  biaya?: number;
  pelaksana?: string;
  catatan?: string;
  status: 'Dilaporkan' | 'Diproses' | 'Selesai' | string;
  tanggal_selesai?: string;
  dokumentasi?: string;
}
