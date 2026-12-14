import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FilePlus,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Layers,
  Send,
  Save,
  RefreshCw,
  Sparkles,
  Code,
  Info,
  ShieldCheck,
  Check,
  Copy,
  FileText,
  Flame,
  Award,
  ArrowRight,
  Database,
  Sliders,
  HelpCircle
} from 'lucide-react';
import {
  KecamatanKotaCirebon,
  StatusKegiatan,
  BidangMinat,
  KelompokUsia,
  JenisKelamin,
  StatusKeaktifan,
  BidangInduk,
  JenisLokasi
} from '../../types';
import { DAFTAR_KECAMATAN, KELURAHAN_PER_KECAMATAN } from '../../data/referenceData';
import { useAuth } from '../../context/AuthContext';
import { NavTab } from '../layout/Sidebar';

interface FormInputDataViewProps {
  onNavigate?: (tab: NavTab) => void;
}

// 4 Bidang Induk Utama Resmi DISPORA (Unit Pelaksana menggantikan UPT)
export const PILIHAN_BIDANG_INDUK: BidangInduk[] = [
  'Sekretariat',
  'Bidang Kepemudaan',
  'Bidang Keolahragaan',
  'Unit Pelaksana'
];

// Klasifikasi / Pilar Hierarkis per Bidang Induk
export const KLASIFIKASI_PER_BIDANG_INDUK: Record<BidangInduk, string[]> = {
  Sekretariat: ['Umum', 'Kepegawaian', 'BMD', 'Program', 'Keuangan'],
  'Bidang Kepemudaan': [
    'Pemberdayaan dan Pengembangan Pemuda',
    'Pemberdayaan dan Organisasi Keolahragaan',
    'Pengembangan Kapasitas dan Kepramukaan'
  ],
  'Bidang Keolahragaan': [
    'Pembudayaan Olahraga',
    'Peningkatan Prestasi Olahraga',
    'Pengembangan Organisasi dan Olahraga'
  ],
  'Unit Pelaksana': [
    'Peminjaman Sarana Prasarana Olahraga'
  ]
};

const BIDANG_INDUK_LABEL: Record<BidangInduk, string> = {
  Sekretariat: 'Sekretariat',
  'Bidang Kepemudaan': 'Bidang Kepemudaan',
  'Bidang Keolahragaan': 'Bidang Keolahragaan',
  'Unit Pelaksana': 'Unit Pelaksana'
};

// 5 Pilar Bidang Kegiatan Kompatibel dengan Laravel StoreKegiatanRequest
const BIDANG_KEGIATAN_OPTIONS = [
  'Kewirausahaan',
  'Seni Budaya',
  'Teknologi & Inovasi',
  'Kepemimpinan & Organisasi',
  'Olahraga & Prestasi'
] as const;

// Mapping ID Kecamatan untuk Laravel REST API
const KECAMATAN_ID_MAP: Record<KecamatanKotaCirebon, number> = {
  Kejaksan: 1,
  Kesambi: 2,
  Lemahwungkuk: 3,
  Harjamukti: 4,
  Pekalipan: 5
};

// Preset Template Cepat untuk Pengujian
interface PresetKegiatan {
  nama: string;
  bidangInduk: BidangInduk;
  klasifikasi: string;
  bentukKegiatan: string;
  jenisLokasi: JenisLokasi;
  kecamatan?: KecamatanKotaCirebon;
  lokasi: string;
  lokasiSpesifik?: string;
  pesertaTotal: number;
  pj: string;
  anggaran: string;
  deskripsi: string;
}

const PRESET_CONTOH_KEGIATAN: PresetKegiatan[] = [
  {
    nama: 'Pelatihan Wirausaha Digital & E-Commerce Pemuda Pesisir',
    bidangInduk: 'Bidang Kepemudaan',
    klasifikasi: 'Pemberdayaan dan Pengembangan Pemuda',
    bentukKegiatan: 'Pelatihan & Inkubasi Bisnis',
    jenisLokasi: 'Dalam Kota',
    kecamatan: 'Lemahwungkuk',
    lokasi: 'Aula Sentra Kerajinan Pesisir Panjunan',
    pesertaTotal: 120,
    pj: 'Seksi Kewirausahaan Pemuda',
    anggaran: 'APBD DISPORA TA 2026',
    deskripsi: 'Pelatihan pembuatan storefront digital dan pemasaran produk kerajinan kerang bagi pemuda pesisir.'
  },
  {
    nama: 'Turnamen Futsal Piala Walikota Antar-Kecamatan Cirebon',
    bidangInduk: 'Bidang Keolahragaan',
    klasifikasi: 'Pengembangan Organisasi dan Olahraga',
    bentukKegiatan: 'Turnamen & Kompetisi Olahraga',
    jenisLokasi: 'Dalam Kota',
    kecamatan: 'Kesambi',
    lokasi: 'GOR Bima Sport Center Kota Cirebon',
    pesertaTotal: 320,
    pj: 'Bidang Keolahragaan & PSSI Cirebon',
    anggaran: 'APBD DISPORA & Sponsor Mandiri',
    deskripsi: 'Kompetisi futsal kategori usia pemuda untuk penjaringan atlet Porprov Jawa Barat.'
  },
  {
    nama: 'Rapat Koordinasi Evaluasi Program Kerja & Penatausahaan BMD',
    bidangInduk: 'Sekretariat',
    klasifikasi: 'BMD',
    bentukKegiatan: 'Rapat Koordinasi & Verifikasi Aset',
    jenisLokasi: 'Dalam Kota',
    kecamatan: 'Kejaksan',
    lokasi: 'Ruang Rapat Utama Gedung Pemuda Cirebon',
    pesertaTotal: 45,
    pj: 'Subbag Program & Keuangan',
    anggaran: 'DPA Sekretariat DISPORA TA 2026',
    deskripsi: 'Sinkronisasi serapan anggaran program dinas dan sensus barang milik daerah.'
  },
  {
    nama: 'Fasilitasi Peminjaman Sarana Prasarana GOR & Stadion Bima',
    bidangInduk: 'Unit Pelaksana',
    klasifikasi: 'Peminjaman Sarana Prasarana Olahraga',
    bentukKegiatan: 'Pelayanan Peminjaman Sarana Prasarana',
    jenisLokasi: 'Dalam Kota',
    kecamatan: 'Kesambi',
    lokasi: 'Kompleks Stadion & Hall Bima Cirebon',
    pesertaTotal: 160,
    pj: 'Unit Pelaksana Fasilitas Olahraga',
    anggaran: 'Operasional Unit Pelaksana TA 2026',
    deskripsi: 'Pelayanan dan pengaturan jadwal pemanfaatan gelanggang olahraga pemuda dan komunitas atlet.'
  },
  {
    nama: 'Studi Komparasi Kepramukaan & Kepeloporan Pemuda Jawa Barat',
    bidangInduk: 'Bidang Kepemudaan',
    klasifikasi: 'Pengembangan Kapasitas dan Kepramukaan',
    bentukKegiatan: 'Studi Komparasi & Kunjungan Lapangan',
    jenisLokasi: 'Luar Kota',
    lokasi: 'Bumi Perkemahan Kiara Payung, Jatinangor',
    lokasiSpesifik: 'Bumi Perkemahan Kiara Payung, Jatinangor, Kab. Sumedang - Bandung',
    pesertaTotal: 50,
    pj: 'Seksi Kepemimpinan Pemuda & Kepramukaan',
    anggaran: 'APBD DISPORA TA 2026',
    deskripsi: 'Penguatan kemandirian organisasi kepramukaan dan kerelawanan tanggap bencana pemuda.'
  }
];

export const FormInputDataView: React.FC<FormInputDataViewProps> = ({ onNavigate }) => {
  const { currentUser, addKegiatan, addPrestasi, addPemuda, kegiatanList } = useApp();
  const { user, logout } = useAuth();
  const currentRole = user?.role || 'pimpinan';

  // Mode Tab: 'kegiatan' vs 'pemuda'
  const [activeFormTab, setActiveFormTab] = useState<'kegiatan' | 'pemuda'>('kegiatan');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showJsonPayload, setShowJsonPayload] = useState<boolean>(false);
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);

  // Status Notifikasi
  const [notification, setNotification] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
    detail?: string;
  } | null>(null);

  // Riwayat input sesi ini
  const [recentInputs, setRecentInputs] = useState<Array<{
    id: string;
    nama: string;
    bidang_induk?: BidangInduk;
    klasifikasi?: string;
    bentuk_kegiatan?: string;
    jenis_lokasi?: JenisLokasi;
    lokasi?: string;
    tipe?: BidangMinat;
    wilayah?: KecamatanKotaCirebon;
    waktu: string;
    status: StatusKegiatan | StatusKeaktifan;
  }>>(() => {
    try {
      const savedHistory = sessionStorage.getItem('simap_recent_inputs');
      const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];
      return Array.isArray(parsedHistory) ? parsedHistory : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('simap_recent_inputs', JSON.stringify(recentInputs));
    } catch {
      // Riwayat tetap tersedia di state jika penyimpanan browser tidak aktif.
    }
  }, [recentInputs]);

  // ================= STATE FORM KEGIATAN =================
  const todayStr = new Date().toISOString().split('T')[0];
  const nextWeekDate = new Date();
  nextWeekDate.setDate(nextWeekDate.getDate() + 3);
  const nextWeekStr = nextWeekDate.toISOString().split('T')[0];

  const [formKegiatan, setFormKegiatan] = useState({
    nama_kegiatan: '',
    bidang_induk: 'Bidang Kepemudaan' as BidangInduk,
    bidang_kegiatan: 'Kewirausahaan' as typeof BIDANG_KEGIATAN_OPTIONS[number],
    klasifikasi_pilar: 'Pemberdayaan dan Pengembangan Pemuda',
    kategori_bentuk_kegiatan: '', // Teks bebas/manual input
    jenis_lokasi: 'Dalam Kota' as JenisLokasi,
    lokasi_spesifik: '', // Alamat/tempat spesifik jika Luar Kota
    kecamatan: 'Kejaksan' as KecamatanKotaCirebon,
    kelurahan: 'Kebonbaru',
    lokasi: '', // Lokasi/gedung jika Dalam Kota
    tanggal_mulai: todayStr,
    tanggal_selesai: nextWeekStr,
    jumlah_peserta_total: 100,
    jumlah_peserta_pemuda: 80, // Jumlah peserta yang termasuk kategori pemuda (16-30 tahun)
    status_kegiatan: 'Terlaksana' as StatusKegiatan,
    penanggung_jawab: 'Seksi Kewirausahaan Pemuda',
    anggaran_sumber: 'APBD DISPORA TA 2026',
    hasil_kegiatan: '',
    keterangan: ''
  });

  const [formPrestasiOlahraga, setFormPrestasiOlahraga] = useState({
    jenis: 'Individu' as 'Individu' | 'Tim',
    nama_atlet: '',
    medali: 'Medali Emas' as 'Medali Emas' | 'Medali Perak' | 'Medali Perunggu',
    nama_kejuaraan: '',
    tingkat: 'Kota' as 'Kecamatan' | 'Kota' | 'Provinsi' | 'Nasional' | 'Internasional'
  });

  // ================= STATE FORM PEMUDA =================
  const [formPemuda, setFormPemuda] = useState({
    kode_registrasi: `PMD-CRB-${Math.floor(1000 + Math.random() * 9000)}`,
    nama_inisial: '',
    kecamatan: 'Kejaksan' as KecamatanKotaCirebon,
    kelurahan: 'Kebonbaru',
    kelompok_usia: '19-24 Tahun' as KelompokUsia,
    jenis_kelamin: 'L' as JenisKelamin,
    status_aktif: 'Aktif' as StatusKeaktifan,
    bidang_minat: 'Kewirausahaan' as BidangMinat,
    organisasi_komunitas: '',
    status_prestasi: 'Belum' as 'Pernah Berprestasi' | 'Belum'
  });

  // Kalkulasi rasio partisipasi pemuda untuk live visual indicator
  const rasioPartisipasi = formKegiatan.jumlah_peserta_total > 0
    ? Math.min(100, Math.round((formKegiatan.jumlah_peserta_pemuda / formKegiatan.jumlah_peserta_total) * 100))
    : 0;

  const isTanggalValid = formKegiatan.tanggal_selesai >= formKegiatan.tanggal_mulai;

  // Handler Apply Preset Cepat
  const applyPresetKegiatan = (preset: PresetKegiatan) => {
    setFormKegiatan(prev => ({
      ...prev,
      nama_kegiatan: preset.nama,
      bidang_induk: preset.bidangInduk,
      bidang_kegiatan: preset.bidangInduk === 'Bidang Keolahragaan' || preset.bidangInduk === 'Unit Pelaksana'
        ? 'Olahraga & Prestasi'
        : preset.bidangInduk === 'Sekretariat' ? 'Kepemimpinan & Organisasi' : 'Kewirausahaan',
      klasifikasi_pilar: preset.klasifikasi,
      kategori_bentuk_kegiatan: preset.bentukKegiatan,
      jenis_lokasi: preset.jenisLokasi,
      kecamatan: preset.kecamatan || 'Kejaksan',
      kelurahan: preset.kecamatan ? (KELURAHAN_PER_KECAMATAN[preset.kecamatan][0] || 'Umum') : 'Umum',
      lokasi: preset.lokasi,
      lokasi_spesifik: preset.lokasiSpesifik || preset.lokasi,
      jumlah_peserta_total: preset.pesertaTotal,
      jumlah_peserta_pemuda: Math.round(preset.pesertaTotal * 0.8), // Default estimasi 80% dari total peserta adalah pemuda
      penanggung_jawab: preset.pj,
      anggaran_sumber: preset.anggaran,
      hasil_kegiatan: preset.deskripsi,
      keterangan: `Entri simulasi berbasis standar klasifikasi ${preset.bidangInduk}`
    }));
    setFormPrestasiOlahraga({ jenis: 'Individu', nama_atlet: '', medali: 'Medali Emas', nama_kejuaraan: '', tingkat: 'Kota' });
    setNotification({
      type: 'info',
      message: 'Contoh preset kegiatan berhasil diterapkan ke dalam form!',
      detail: `Data "${preset.nama}" (${preset.bidangInduk}) siap disimpan atau diedit lebih lanjut.`
    });
  };

  // Lokasi tersimpan gabungan
  const lokasiTersimpan = formKegiatan.jenis_lokasi === 'Luar Kota'
    ? `${formKegiatan.lokasi_spesifik.trim()} [Luar Kota]`
    : `${formKegiatan.lokasi.trim()}, Kel. ${formKegiatan.kelurahan}`;

  // Generate payload untuk dikirim ke Laravel StoreKegiatanRequest
  const laravelApiPayload = {
    kecamatan_id: formKegiatan.jenis_lokasi === 'Dalam Kota' ? KECAMATAN_ID_MAP[formKegiatan.kecamatan] : 1,
    nama_kegiatan: formKegiatan.nama_kegiatan,
    bidang_kegiatan: formKegiatan.bidang_kegiatan,
    bidang_induk: formKegiatan.bidang_induk,
    klasifikasi_pilar: formKegiatan.klasifikasi_pilar,
    kategori_bentuk_kegiatan: formKegiatan.kategori_bentuk_kegiatan,
    jenis_lokasi: formKegiatan.jenis_lokasi,
    lokasi: lokasiTersimpan,
    tanggal_mulai: formKegiatan.tanggal_mulai,
    tanggal_selesai: formKegiatan.tanggal_selesai,
    jumlah_peserta_total: Number(formKegiatan.jumlah_peserta_total),
    jumlah_peserta_pemuda: Number(formKegiatan.jumlah_peserta_pemuda || 0),
    status: formKegiatan.status_kegiatan === 'Terlaksana' ? 'selesai'
      : formKegiatan.status_kegiatan === 'Sedang Berjalan' ? 'berjalan'
      : formKegiatan.status_kegiatan === 'Direncanakan' ? 'terjadwal' : 'dibatalkan',
    penanggung_jawab: formKegiatan.penanggung_jawab,
    deskripsi: formKegiatan.hasil_kegiatan || formKegiatan.keterangan || 'Tidak ada catatan tambahan.'
  };

  // Submit Handler Kegiatan
  const handleSubmitKegiatan = async (e: React.FormEvent) => {
    e.preventDefault();

    if (currentRole !== 'admin') {
      setNotification({ type: 'error', message: 'Akun pimpinan hanya dapat membaca data. Login sebagai admin untuk menyimpan.' });
      return;
    }

    if (!formKegiatan.nama_kegiatan.trim()) {
      setNotification({
        type: 'error',
        message: 'Nama kegiatan wajib diisi!'
      });
      return;
    }

    if (!formKegiatan.kategori_bentuk_kegiatan.trim()) {
      setNotification({
        type: 'error',
        message: 'Kategori bentuk kegiatan wajib diisi sendiri.'
      });
      return;
    }

    if (formKegiatan.jenis_lokasi === 'Dalam Kota' && !formKegiatan.lokasi.trim()) {
      setNotification({
        type: 'error',
        message: 'Lokasi spesifik / nama gedung di Kota Cirebon wajib diisi!'
      });
      return;
    }

    if (formKegiatan.jenis_lokasi === 'Luar Kota' && !formKegiatan.lokasi_spesifik.trim()) {
      setNotification({
        type: 'error',
        message: 'Alamat / tempat spesifik pelaksanaan di luar kota wajib diisi!'
      });
      return;
    }

    if (!isTanggalValid) {
      setNotification({
        type: 'error',
        message: 'Validasi tanggal gagal: Tanggal selesai harus sama atau setelah tanggal mulai.'
      });
      return;
    }

    if (formKegiatan.bidang_induk === 'Bidang Keolahragaan' && (
      !formPrestasiOlahraga.nama_atlet.trim() || !formPrestasiOlahraga.nama_kejuaraan.trim()
    )) {
      setNotification({
        type: 'error',
        message: 'Data atlet peraih medali wajib diisi untuk input Bidang Keolahragaan.'
      });
      return;
    }

    if (formKegiatan.jumlah_peserta_pemuda > formKegiatan.jumlah_peserta_total) {
      setNotification({
        type: 'error',
        message: 'Validasi peserta gagal: Jumlah peserta pemuda tidak boleh melebihi total seluruh peserta.'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const calculatedBidangUtama: 'Kepemudaan' | 'Keolahragaan' =
        formKegiatan.bidang_induk === 'Bidang Keolahragaan' || formKegiatan.bidang_induk === 'Unit Pelaksana'
          ? 'Keolahragaan'
          : 'Kepemudaan';

      const now = new Date();
      const formattedWaktuInput = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
        now.getDate()
      ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(
        now.getSeconds()
      ).padStart(2, '0')}`;

      // 1. Simpan ke database/state aplikasi (SIMAP local engine)
      addKegiatan({
        nama_kegiatan: formKegiatan.nama_kegiatan.trim(),
        bidang_utama: calculatedBidangUtama,
        bidang_induk: formKegiatan.bidang_induk,
        klasifikasi_pilar: formKegiatan.klasifikasi_pilar,
        kategori_bentuk_kegiatan: formKegiatan.kategori_bentuk_kegiatan.trim() || 'Kegiatan Reguler',
        kategori: `${formKegiatan.bidang_induk} - ${formKegiatan.klasifikasi_pilar}${
          formKegiatan.kategori_bentuk_kegiatan ? ` (${formKegiatan.kategori_bentuk_kegiatan.trim()})` : ''
        }`,
        jenis_lokasi: formKegiatan.jenis_lokasi,
        lokasi_spesifik: formKegiatan.jenis_lokasi === 'Luar Kota' ? formKegiatan.lokasi_spesifik.trim() : undefined,
        lokasi: lokasiTersimpan,
        kecamatan: formKegiatan.jenis_lokasi === 'Luar Kota' ? 'Kejaksan' : formKegiatan.kecamatan,
        tanggal_mulai: formKegiatan.tanggal_mulai,
        tanggal_selesai: formKegiatan.tanggal_selesai,
        jumlah_peserta: Number(formKegiatan.jumlah_peserta_total),
        jumlah_peserta_pemuda: Number(formKegiatan.jumlah_peserta_pemuda || 0),
        status_kegiatan: formKegiatan.status_kegiatan,
        hasil_kegiatan: formKegiatan.hasil_kegiatan || 'Kegiatan berhasil didokumentasikan ke dalam sistem SIMAP.',
        anggaran_sumber: formKegiatan.anggaran_sumber,
        keterangan: formKegiatan.keterangan || `Diinput melalui Form Penginputan Data oleh ${currentUser.nama}`,
        penanggung_jawab: formKegiatan.penanggung_jawab,
        waktu_input: formattedWaktuInput,
        user_input: currentUser.nama
      });

      if (formKegiatan.bidang_induk === 'Bidang Keolahragaan') {
        addPrestasi({
          nama_atlet_pemuda: formPrestasiOlahraga.nama_atlet.trim(),
          kecamatan: formKegiatan.jenis_lokasi === 'Luar Kota' ? 'Kejaksan' : formKegiatan.kecamatan,
          bidang: 'Olahraga',
          nama_prestasi: formPrestasiOlahraga.medali,
          kejuaraan_event: formPrestasiOlahraga.nama_kejuaraan.trim(),
          tingkat: formPrestasiOlahraga.tingkat,
          peringkat: formPrestasiOlahraga.medali,
          tahun: Number(formKegiatan.tanggal_mulai.slice(0, 4)),
          cabor_or_kategori: formKegiatan.klasifikasi_pilar,
          keterangan: `Dicatat dari input kegiatan ${formKegiatan.nama_kegiatan.trim()}.`
        });
      }

      // AppContext menyimpan snapshot ke Laravel dan backend menormalisasikannya
      // ke tabel kegiatan_pemudas dalam transaksi yang sama.
      const apiStatusMsg = 'Data masuk ke snapshot SIMAP dan otomatis dinormalisasi ke tabel kegiatan Laravel.';

      // Update riwayat input sesi ini secara instan (real-time tanpa refresh halaman)
      setRecentInputs(prev => [
        {
          id: `KGT-${Date.now().toString().slice(-5)}`,
          nama: formKegiatan.nama_kegiatan.trim(),
          bidang_induk: formKegiatan.bidang_induk,
          klasifikasi: formKegiatan.klasifikasi_pilar,
          bentuk_kegiatan: formKegiatan.kategori_bentuk_kegiatan.trim() || 'Kegiatan Reguler',
          jenis_lokasi: formKegiatan.jenis_lokasi,
          lokasi: formKegiatan.jenis_lokasi === 'Luar Kota' ? formKegiatan.lokasi_spesifik.trim() : `${formKegiatan.lokasi.trim()}, ${formKegiatan.kecamatan}`,
          waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          status: formKegiatan.status_kegiatan
        },
        ...prev
      ]);

      setNotification({
        type: 'success',
        message: 'Data kegiatan berhasil disimpan!',
        detail: `${apiStatusMsg} Data otomatis masuk ke tabel Riwayat Input Sesi Ini tanpa perlu refresh.`
      });

      // Reset form untuk input selanjutnya
      setFormKegiatan(prev => ({
        ...prev,
        nama_kegiatan: '',
        kategori_bentuk_kegiatan: '',
        lokasi: '',
        lokasi_spesifik: '',
        hasil_kegiatan: '',
        keterangan: ''
      }));
      setFormPrestasiOlahraga({ jenis: 'Individu', nama_atlet: '', medali: 'Medali Emas', nama_kejuaraan: '', tingkat: 'Kota' });

    } catch (err: any) {
      setNotification({
        type: 'error',
        message: 'Terjadi kesalahan saat menyimpan data.',
        detail: err?.message || String(err)
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit Handler Profil Pemuda
  const handleSubmitPemuda = (e: React.FormEvent) => {
    e.preventDefault();

    if (currentRole !== 'admin') {
      setNotification({ type: 'error', message: 'Akun pimpinan hanya dapat membaca data. Login sebagai admin untuk menyimpan.' });
      return;
    }

    if (!formPemuda.nama_inisial.trim()) {
      setNotification({
        type: 'error',
        message: 'Nama inisial pemuda wajib diisi!'
      });
      return;
    }

    addPemuda({
      kode_registrasi: formPemuda.kode_registrasi,
      nama_inisial: formPemuda.nama_inisial,
      kecamatan: formPemuda.kecamatan,
      kelurahan: formPemuda.kelurahan,
      kelompok_usia: formPemuda.kelompok_usia,
      jenis_kelamin: formPemuda.jenis_kelamin,
      status_aktif: formPemuda.status_aktif,
      bidang_minat: formPemuda.bidang_minat,
      organisasi_komunitas: formPemuda.organisasi_komunitas || 'Independen / Belum Terafiliasi',
      status_prestasi: formPemuda.status_prestasi
    });

    setRecentInputs(prev => [
      {
        id: formPemuda.kode_registrasi,
        nama: `Pemuda: ${formPemuda.nama_inisial}`,
        tipe: formPemuda.bidang_minat,
        wilayah: formPemuda.kecamatan,
        waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        status: formPemuda.status_aktif
      },
      ...prev.slice(0, 4)
    ]);

    setNotification({
      type: 'success',
      message: `Profil pemuda (${formPemuda.nama_inisial}) berhasil ditambahkan ke database!`,
      detail: `Kode Registrasi: ${formPemuda.kode_registrasi} • Wilayah: Kec. ${formPemuda.kecamatan}`
    });

    // Reset kode dan inisial
    setFormPemuda(prev => ({
      ...prev,
      kode_registrasi: `PMD-CRB-${Math.floor(1000 + Math.random() * 9000)}`,
      nama_inisial: '',
      organisasi_komunitas: ''
    }));
  };

  const copyPayloadToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(laravelApiPayload, null, 2));
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Title */}
      <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-lg uppercase tracking-wider flex items-center gap-1.5">
                <FilePlus className="w-3.5 h-3.5 text-blue-600" />
                Modul Entri Data Resmi
              </span>
              <span className="text-xs text-slate-500 font-medium">
                DISPORA Kota Cirebon • TA 2026
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Form Penginputan Data
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Formulir terpadu penginputan data kegiatan kepemudaan, keolahragaan, dan profil pemuda dengan validasi real-time serta integrasi Laravel 11 REST API.
            </p>
          </div>

          {/* User Role Badge & Switcher */}
          <div className="flex items-center space-x-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200 self-start lg:self-center">
            <div className="flex items-center space-x-2">
              {currentRole === 'admin' ? (
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                  <Info className="w-4 h-4" />
                </div>
              )}
              <div className="text-left">
                <div className="text-[11px] font-bold text-slate-800 flex items-center gap-1.5">
                  <span>{currentUser.nama}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] uppercase font-bold ${
                    currentRole === 'admin'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {currentRole}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500">
                  {currentRole === 'admin' ? 'Hak Akses Penuh: Entri & Edit' : 'Akses Pimpinan: Pratinjau Form'}
                </div>
              </div>
            </div>

            {currentRole !== 'admin' && (
              <button
                type="button"
                onClick={() => { void logout().catch(() => undefined); }}
                className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center gap-1"
                title="Beralih ke Akun Administrator untuk menyimpan data"
              >
                <span>Login sebagai Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center space-x-2 mt-6 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setActiveFormTab('kegiatan')}
            className={`flex items-center space-x-2 px-5 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all ${
              activeFormTab === 'kegiatan'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50 rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>Form Kegiatan Kepemudaan & Olahraga</span>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-full">
              Utama
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFormTab('pemuda')}
            className={`flex items-center space-x-2 px-5 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all ${
              activeFormTab === 'pemuda'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50 rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4 text-emerald-600" />
            <span>Form Registrasi Pemuda Baru</span>
          </button>
        </div>
      </div>

      {/* Notification Toast Banner */}
      {notification && (
        <div
          className={`p-4 rounded-xl border transition-all flex items-start justify-between ${
            notification.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : notification.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-blue-50 border-blue-200 text-blue-900'
          }`}
        >
          <div className="flex items-start space-x-3">
            {notification.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
            ) : notification.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
            )}
            <div>
              <p className="font-bold text-xs sm:text-sm">{notification.message}</p>
              {notification.detail && (
                <p className="text-[11px] opacity-90 mt-0.5">{notification.detail}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-xs font-semibold opacity-70 hover:opacity-100 ml-4"
          >
            ✕
          </button>
        </div>
      )}

      {/* ===================== TAB 1: FORM KEGIATAN ===================== */}
      {activeFormTab === 'kegiatan' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200">
              {/* Preset Bar */}
              <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Isi Cepat Contoh Kegiatan (1-Click Presets):</span>
                  </div>
                  <span className="text-[10px] text-slate-500">Klik untuk autofill form</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PRESET_CONTOH_KEGIATAN.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => applyPresetKegiatan(preset)}
                      className="text-left p-2.5 bg-white hover:bg-blue-50/80 border border-slate-200 hover:border-blue-300 rounded-lg transition-all group"
                    >
                      <div className="text-[11px] font-bold text-slate-800 group-hover:text-blue-700 line-clamp-1">
                        {preset.nama}
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center justify-between mt-1">
                        <span>{preset.jenisLokasi === 'Luar Kota' ? 'Luar Kota' : `Kec. ${preset.kecamatan}`}</span>
                        <span className="font-semibold text-blue-600">{preset.pesertaTotal} Peserta</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Element */}
              <form onSubmit={handleSubmitKegiatan} className="space-y-5">
                {/* Bagian 1: Identitas & Klasifikasi Kegiatan */}
                <div className="space-y-4">
                  <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      1. Identitas & Klasifikasi Bidang
                    </h3>
                    <span className="text-[10px] text-rose-500 font-bold">* Wajib diisi</span>
                  </div>

                  {/* Nama Kegiatan */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nama Kegiatan / Agenda <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Pelatihan Wirausaha Digital & E-Commerce Pemuda Pesisir"
                      value={formKegiatan.nama_kegiatan}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, nama_kegiatan: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white placeholder:text-slate-400"
                    />
                  </div>

                  {/* Grid 1: Bidang Induk & Klasifikasi / Pilar Hierarkis */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Bidang Induk <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={formKegiatan.bidang_induk}
                        onChange={(e) => {
                          const newBidang = e.target.value as BidangInduk;
                          const availableKlasifikasi = KLASIFIKASI_PER_BIDANG_INDUK[newBidang] || [];
                          setFormKegiatan({
                            ...formKegiatan,
                            bidang_induk: newBidang,
                            klasifikasi_pilar: availableKlasifikasi[0] || ''
                          });
                        }}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-semibold"
                      >
                        {PILIHAN_BIDANG_INDUK.map((bidang) => (
                          <option key={bidang} value={bidang}>
                            {BIDANG_INDUK_LABEL[bidang]}
                          </option>
                        ))}
                      </select>
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Pilihan resmi: Sekretariat, Bidang Kepemudaan, Bidang Keolahragaan, dan Unit Pelaksana
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Klasifikasi / Pilar {formKegiatan.bidang_induk} <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={formKegiatan.klasifikasi_pilar}
                        onChange={(e) => setFormKegiatan({
                          ...formKegiatan,
                          klasifikasi_pilar: e.target.value
                        })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                      >
                        {(KLASIFIKASI_PER_BIDANG_INDUK[formKegiatan.bidang_induk] || []).map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Dinamis tersaring menurut struktur Bidang Induk terpilih
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Bidang Kegiatan untuk Analitik <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formKegiatan.bidang_kegiatan}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, bidang_kegiatan: e.target.value as typeof BIDANG_KEGIATAN_OPTIONS[number] })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                    >
                      {BIDANG_KEGIATAN_OPTIONS.map((bidang) => <option key={bidang} value={bidang}>{bidang}</option>)}
                    </select>
                  </div>

                  {/* Grid 2: Kategori Bentuk Kegiatan (MANUAL TEXT INPUT) & Status Pelaksanaan */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Kategori Bentuk Kegiatan <span className="text-blue-600 font-normal">(Input Bebas/Manual)</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Pelatihan, Bimbingan Teknis, Turnamen, Sosialisasi, Workshop, Rapat Koordinasi, dll."
                        value={formKegiatan.kategori_bentuk_kegiatan}
                        onChange={(e) => setFormKegiatan({ ...formKegiatan, kategori_bentuk_kegiatan: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400 font-medium"
                      />
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Teks manual bebas tanpa batasan opsi dropdown
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Status Pelaksanaan <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={formKegiatan.status_kegiatan}
                        onChange={(e) => setFormKegiatan({
                          ...formKegiatan,
                          status_kegiatan: e.target.value as StatusKegiatan
                        })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                      >
                        <option value="Terlaksana">Terlaksana (Selesai)</option>
                        <option value="Sedang Berjalan">Sedang Berjalan</option>
                        <option value="Direncanakan">Direncanakan (Terjadwal)</option>
                        <option value="Dibatalkan">Dibatalkan</option>
                      </select>
                    </div>
                  </div>

                  {formKegiatan.bidang_induk === 'Bidang Kepemudaan' && (
                    <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
                      <p className="text-xs font-bold text-blue-900">Form Bidang Kepemudaan</p>
                      <p className="text-[11px] text-blue-800">
                        Pilih satu bidang kepemudaan: pemberdayaan dan pengembangan pemuda, pemberdayaan dan organisasi keolahragaan, atau pengembangan kapasitas dan kepramukaan.
                      </p>
                    </div>
                  )}

                  {formKegiatan.bidang_induk === 'Bidang Keolahragaan' && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-3">
                      <div>
                        <p className="text-xs font-bold text-amber-900">Form Peraih Medali</p>
                        <p className="text-[11px] text-amber-800">Catatan ini otomatis masuk ke Data Pemuda & Atlet Berprestasi.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="text-xs font-semibold text-slate-700">
                          Jenis Peserta <span className="text-rose-500">*</span>
                          <select value={formPrestasiOlahraga.jenis} onChange={(e) => setFormPrestasiOlahraga({ ...formPrestasiOlahraga, jenis: e.target.value as typeof formPrestasiOlahraga.jenis })} className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-normal">
                            <option value="Individu">Individu</option><option value="Tim">Tim</option>
                          </select>
                        </label>
                        <label className="text-xs font-semibold text-slate-700">
                          Nama Atlet / Nama Grup <span className="text-rose-500">*</span>
                          <input
                            value={formPrestasiOlahraga.nama_atlet}
                            onChange={(e) => setFormPrestasiOlahraga({ ...formPrestasiOlahraga, nama_atlet: e.target.value })}
                            placeholder={formPrestasiOlahraga.jenis === 'Tim' ? 'Nama grup peraih medali' : 'Nama atlet peraih medali'}
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-normal"
                          />
                        </label>
                        <label className="text-xs font-semibold text-slate-700">
                          Medali <span className="text-rose-500">*</span>
                          <select
                            value={formPrestasiOlahraga.medali}
                            onChange={(e) => setFormPrestasiOlahraga({ ...formPrestasiOlahraga, medali: e.target.value as typeof formPrestasiOlahraga.medali })}
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-normal"
                          >
                            <option>Medali Emas</option>
                            <option>Medali Perak</option>
                            <option>Medali Perunggu</option>
                          </select>
                        </label>
                        <label className="text-xs font-semibold text-slate-700">
                          Kejuaraan / Event <span className="text-rose-500">*</span>
                          <input
                            value={formPrestasiOlahraga.nama_kejuaraan}
                            onChange={(e) => setFormPrestasiOlahraga({ ...formPrestasiOlahraga, nama_kejuaraan: e.target.value })}
                            placeholder="Nama kejuaraan atau event"
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-normal"
                          />
                        </label>
                        <label className="text-xs font-semibold text-slate-700">
                          Tingkat Kejuaraan <span className="text-rose-500">*</span>
                          <select
                            value={formPrestasiOlahraga.tingkat}
                            onChange={(e) => setFormPrestasiOlahraga({ ...formPrestasiOlahraga, tingkat: e.target.value as typeof formPrestasiOlahraga.tingkat })}
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-normal"
                          >
                            <option>Kecamatan</option>
                            <option>Kota</option>
                            <option>Provinsi</option>
                            <option>Nasional</option>
                            <option>Internasional</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bagian 2: Wilayah & Lokasi (Pilihan Dalam Kota vs Luar Kota) */}
                <div className="space-y-4 pt-2">
                  <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-rose-600" />
                      2. Lokasi Pelaksanaan Kegiatan
                    </h3>
                    <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setFormKegiatan({ ...formKegiatan, jenis_lokasi: 'Dalam Kota' })}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                          formKegiatan.jenis_lokasi === 'Dalam Kota'
                            ? 'bg-white text-blue-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Dalam Kota (Kota Cirebon)
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormKegiatan({ ...formKegiatan, jenis_lokasi: 'Luar Kota' })}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                          formKegiatan.jenis_lokasi === 'Luar Kota'
                            ? 'bg-white text-rose-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Luar Kota
                      </button>
                    </div>
                  </div>

                  {/* Kondisional jika Dalam Kota */}
                  {formKegiatan.jenis_lokasi === 'Dalam Kota' ? (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Kecamatan Kota Cirebon <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formKegiatan.kecamatan}
                            onChange={(e) => {
                              const kec = e.target.value as KecamatanKotaCirebon;
                              setFormKegiatan({
                                ...formKegiatan,
                                kecamatan: kec,
                                kelurahan: KELURAHAN_PER_KECAMATAN[kec][0] || ''
                              });
                            }}
                            className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                          >
                            {DAFTAR_KECAMATAN.map((kec) => (
                              <option key={kec} value={kec}>
                                Kecamatan {kec} (ID: {KECAMATAN_ID_MAP[kec]})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Kelurahan
                          </label>
                          <select
                            value={formKegiatan.kelurahan}
                            onChange={(e) => setFormKegiatan({ ...formKegiatan, kelurahan: e.target.value })}
                            className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                          >
                            {KELURAHAN_PER_KECAMATAN[formKegiatan.kecamatan]?.map((kel) => (
                              <option key={kel} value={kel}>
                                Kelurahan {kel}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Lokasi / Nama Gedung / Fasilitas di Cirebon <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required={formKegiatan.jenis_lokasi === 'Dalam Kota'}
                          placeholder="Contoh: Gedung Pemuda Cirebon, GOR Bima, Balai Kelurahan Panjunan, dll"
                          value={formKegiatan.lokasi}
                          onChange={(e) => setFormKegiatan({ ...formKegiatan, lokasi: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 bg-white"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Kondisional jika Luar Kota */
                    <div className="space-y-3 animate-in fade-in duration-200">
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2.5 text-xs text-amber-900">
                        <MapPin className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                        <div>
                          <span className="font-bold">Kegiatan Diselenggarakan di Luar Wilayah Kota Cirebon.</span>
                          <p className="text-[11px] text-amber-800 mt-0.5">
                            Ketikkan lokasi atau alamat spesifik di bawah ini. Anda tidak perlu memilih kecamatan internal Kota Cirebon.
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Lokasi / Alamat Spesifik (Luar Kota) <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required={formKegiatan.jenis_lokasi === 'Luar Kota'}
                          placeholder="Contoh: Gedung Sate Bandung / Kab. Kuningan / Bumi Perkemahan Kiara Payung, Jatinangor"
                          value={formKegiatan.lokasi_spesifik}
                          onChange={(e) => setFormKegiatan({ ...formKegiatan, lokasi_spesifik: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-rose-200 focus:border-rose-500 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-rose-400 bg-white"
                        />
                        <span className="text-[10px] text-slate-500 mt-1 block">
                          Format tersimpan otomatis: "[Nama Alamat/Gedung] [Luar Kota]"
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bagian 3: Waktu Pelaksanaan */}
                <div className="space-y-4 pt-2">
                  <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      3. Waktu Pelaksanaan
                    </h3>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Rentang waktu pelaksanaan
                    </span>
                  </div>

                  {/* Tanggal Mulai & Selesai */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Tanggal Mulai <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formKegiatan.tanggal_mulai}
                        onChange={(e) => setFormKegiatan({ ...formKegiatan, tanggal_mulai: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Tanggal Selesai <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formKegiatan.tanggal_selesai}
                        onChange={(e) => setFormKegiatan({ ...formKegiatan, tanggal_selesai: e.target.value })}
                        className={`w-full px-3.5 py-2.5 border rounded-xl text-xs bg-white text-slate-800 focus:ring-2 ${
                          !isTanggalValid
                            ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30'
                            : 'border-slate-300 focus:ring-blue-500'
                        }`}
                      />
                      {!isTanggalValid && (
                        <p className="text-[10px] text-rose-600 mt-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3 h-3" />
                          Tanggal selesai harus sama atau setelah tanggal mulai!
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Jumlah Peserta */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Total Seluruh Peserta (Orang) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        min={1}
                        value={formKegiatan.jumlah_peserta_total}
                        onChange={(e) => setFormKegiatan({
                          ...formKegiatan,
                          jumlah_peserta_total: Math.max(0, parseInt(e.target.value) || 0)
                        })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Peserta Pemuda (16-30 Tahun) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        min={0}
                        max={formKegiatan.jumlah_peserta_total}
                        value={formKegiatan.jumlah_peserta_pemuda}
                        onChange={(e) => setFormKegiatan({
                          ...formKegiatan,
                          jumlah_peserta_pemuda: Math.min(
                            formKegiatan.jumlah_peserta_total,
                            Math.max(0, parseInt(e.target.value) || 0)
                          )
                        })}
                        className={`w-full px-3.5 py-2.5 border rounded-xl text-xs bg-white font-semibold text-slate-800 focus:ring-2 ${
                          formKegiatan.jumlah_peserta_pemuda > formKegiatan.jumlah_peserta_total
                            ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/40 text-rose-700'
                            : 'border-slate-300 focus:ring-blue-500'
                        }`}
                      />
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Maks. {formKegiatan.jumlah_peserta_total} orang (= total peserta)
                      </span>
                    </div>
                  </div>


                </div>

                {/* Bagian 4: Penanggung Jawab & Pendanaan */}

                <div className="space-y-4 pt-2">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-amber-600" />
                      4. Penanggung Jawab & Pendanaan
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Penanggung Jawab / Seksi Pelaksana <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Seksi Kewirausahaan Pemuda DISPORA"
                        value={formKegiatan.penanggung_jawab}
                        onChange={(e) => setFormKegiatan({ ...formKegiatan, penanggung_jawab: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Sumber Anggaran
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: APBD DISPORA TA 2026 / Kemenpora / CSR"
                        value={formKegiatan.anggaran_sumber}
                        onChange={(e) => setFormKegiatan({ ...formKegiatan, anggaran_sumber: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Hasil / Output Capaian Kegiatan
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ringkasan hasil kegiatan, jumlah pemuda yang terlatih, tindak lanjut, dsb."
                      value={formKegiatan.hasil_kegiatan}
                      onChange={(e) => setFormKegiatan({ ...formKegiatan, hasil_kegiatan: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  </div>
                </div>

                {/* Submit Action Box */}
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  {/* Toggle Sync REST API */}
                  <div className="flex items-center justify-between p-3 bg-blue-50/80 border border-blue-200 rounded-xl">
                    <div className="flex items-center space-x-2.5">
                      <Database className="w-4 h-4 text-blue-600 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-blue-950">
                          Sinkronisasi Database Laravel
                        </div>
                        <div className="text-[10px] text-blue-700">
                          Snapshot dan tabel kegiatan diselaraskan otomatis dalam satu transaksi backend.
                        </div>
                      </div>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setShowJsonPayload(!showJsonPayload)}
                      className="text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1.5 order-2 sm:order-1"
                    >
                      <Code className="w-3.5 h-3.5" />
                      <span>{showJsonPayload ? 'Sembunyikan' : 'Lihat'} Payload JSON API</span>
                    </button>

                    <div className="flex items-center space-x-2 w-full sm:w-auto order-1 sm:order-2">
                      <button
                        type="submit"
                        disabled={currentRole !== 'admin' || isSubmitting || !isTanggalValid}
                        className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Menyimpan ke Database...</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            <span>Simpan Data Kegiatan</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* JSON Payload Inspector */}
            {showJsonPayload && (
              <div className="bg-slate-900 text-slate-200 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-white">
                    <Code className="w-4 h-4 text-emerald-400" />
                    <span>Live JSON Payload Normalisasi Kegiatan</span>
                  </div>
                  <button
                    type="button"
                    onClick={copyPayloadToClipboard}
                    className="text-[10px] px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded flex items-center gap-1 transition-colors"
                  >
                    {copiedPayload ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedPayload ? 'Tersalin' : 'Salin JSON'}</span>
                  </button>
                </div>
                <pre className="text-emerald-400 font-mono text-[11px] leading-relaxed bg-black/50 p-3 rounded-xl overflow-x-auto">
                  {JSON.stringify(laravelApiPayload, null, 2)}
                </pre>
                <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800">
                  <span>Controller: App\Http\Controllers\Api\KegiatanPemudaController@store</span>
                  <span>FormRequest: StoreKegiatanRequest</span>
                </div>
              </div>
            )}

            {/* Tabel Riwayat Input Sesi Ini (Live Instant Update) */}
            {recentInputs.length > 0 && (
              <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center space-x-2">
                    <Layers className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-slate-900 text-sm">
                      Tabel Riwayat Input Sesi Ini (Pembaruan Instan)
                    </h3>
                  </div>
                  <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                    {recentInputs.length} Data Tersimpan
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-y border-slate-200">
                        <th className="py-2.5 px-3">Waktu</th>
                        <th className="py-2.5 px-3">Nama Kegiatan</th>
                        <th className="py-2.5 px-3">Bidang Induk</th>
                        <th className="py-2.5 px-3">Klasifikasi / Pilar</th>
                        <th className="py-2.5 px-3">Bentuk Kegiatan</th>
                        <th className="py-2.5 px-3">Lokasi</th>
                        <th className="py-2.5 px-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recentInputs.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                            {item.waktu}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-slate-900 max-w-[200px]">
                            {item.nama}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              item.bidang_induk === 'Sekretariat' ? 'bg-purple-100 text-purple-800' :
                              item.bidang_induk === 'Bidang Kepemudaan' ? 'bg-blue-100 text-blue-800' :
                              item.bidang_induk === 'Bidang Keolahragaan' ? 'bg-emerald-100 text-emerald-800' :
                              'bg-amber-100 text-amber-800'
                            }`}>
                              {item.bidang_induk ? BIDANG_INDUK_LABEL[item.bidang_induk] : 'Data Pemuda'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap font-medium">
                            {item.klasifikasi || item.tipe}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 max-w-[150px]">
                            {item.bentuk_kegiatan || 'Pendataan'}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold mr-1.5 ${
                              item.jenis_lokasi === 'Luar Kota' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {item.jenis_lokasi || 'Dalam Kota'}
                            </span>
                            <span className="text-slate-700">{item.lokasi || item.wilayah}</span>
                          </td>
                          <td className="py-2.5 px-3 text-center whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              item.status === 'Terlaksana' ? 'bg-emerald-100 text-emerald-800' :
                              item.status === 'Sedang Berjalan' ? 'bg-blue-100 text-blue-800' :
                              item.status === 'Direncanakan' ? 'bg-amber-100 text-amber-800' :
                              'bg-rose-100 text-rose-800'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right Info & Recent Column (1 Col) */}
          <div className="space-y-6">
            {/* Info Standar Monev DISPORA */}
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 space-y-4">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Panduan Klasifikasi SIMAP DISPORA
              </h4>
              <ul className="text-xs text-slate-600 space-y-2.5">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span><strong>4 Bidang Induk:</strong> Sekretariat, Bidang Kepemudaan, Bidang Keolahragaan, dan Unit Pelaksana.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span><strong>Bentuk Kegiatan Manual:</strong> Kategori bentuk kegiatan menggunakan input teks bebas sehingga fleksibel merekam jenis pelatihan, turnamen, bimtek, atau kegiatan lainnya.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span><strong>Jenis Lokasi:</strong> Mendukung pemilihan "Dalam Kota" (5 kecamatan Kota Cirebon) dan "Luar Kota" dengan alamat spesifik.</span>
                </li>
              </ul>
            </div>

            {/* Riwayat Penginputan Terkini Sidebar */}
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  Riwayat Input Sesi Ini
                </h4>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold border border-emerald-200">
                  {recentInputs.length} Item
                </span>
              </div>

              {recentInputs.length === 0 ? (
                <div className="p-4 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
                  Belum ada data yang diinput pada sesi browser saat ini. Simpan data di samping untuk melihat riwayat instan.
                </div>
              ) : (
                <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                  {recentInputs.map((item) => (
                    <div key={item.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 line-clamp-1">{item.nama}</span>
                        <span className="text-[10px] text-slate-400 shrink-0 font-mono ml-1">{item.waktu}</span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                          item.bidang_induk === 'Sekretariat' ? 'bg-purple-100 text-purple-800' :
                          item.bidang_induk === 'Bidang Kepemudaan' ? 'bg-blue-100 text-blue-800' :
                          item.bidang_induk === 'Bidang Keolahragaan' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {item.bidang_induk ? BIDANG_INDUK_LABEL[item.bidang_induk] : 'Data Pemuda'}
                        </span>
                        <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded text-[10px] font-medium">
                          {item.klasifikasi || item.tipe}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                        <span className="line-clamp-1">{item.lokasi || item.wilayah}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('kegiatan')}
                  className="w-full mt-2 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Buka Tabel Data Kegiatan Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB 2: FORM REGISTRASI PEMUDA ===================== */}
      {activeFormTab === 'pemuda' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200">
              <form onSubmit={handleSubmitPemuda} className="space-y-5">
                <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600" />
                    Registrasi Profil Pemuda Terverifikasi
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    Kode: {formPemuda.kode_registrasi}
                  </span>
                </div>

                {/* Nama Inisial & Jenis Kelamin */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nama Inisial Pemuda (Anonim/Aman) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: A. Pratama, R. Fauzi, S. Nurhaliza"
                      value={formPemuda.nama_inisial}
                      onChange={(e) => setFormPemuda({ ...formPemuda, nama_inisial: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">
                      Privasi dilindungi UU PDP: Gunakan nama inisial untuk analisis publik.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Jenis Kelamin <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formPemuda.jenis_kelamin}
                      onChange={(e) => setFormPemuda({ ...formPemuda, jenis_kelamin: e.target.value as JenisKelamin })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="L">Laki-Laki (L)</option>
                      <option value="P">Perempuan (P)</option>
                    </select>
                  </div>
                </div>

                {/* Kelompok Usia & Status Keaktifan */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Kelompok Usia (Kemenpora/UU No. 40/2009)
                    </label>
                    <select
                      value={formPemuda.kelompok_usia}
                      onChange={(e) => setFormPemuda({ ...formPemuda, kelompok_usia: e.target.value as KelompokUsia })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="16-18 Tahun">16-18 Tahun (Pemuda Awal / Pelajar)</option>
                      <option value="19-24 Tahun">19-24 Tahun (Pemuda Madya / Mahasiswa / Fresh)</option>
                      <option value="25-30 Tahun">25-30 Tahun (Pemuda Akhir / Produktif)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Status Keaktifan Organisasi
                    </label>
                    <select
                      value={formPemuda.status_aktif}
                      onChange={(e) => setFormPemuda({ ...formPemuda, status_aktif: e.target.value as StatusKeaktifan })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-semibold"
                    >
                      <option value="Aktif">Aktif (Rutin Mengikuti Kegiatan DISPORA)</option>
                      <option value="Cukup Aktif">Cukup Aktif (Insidental)</option>
                      <option value="Non-Aktif">Non-Aktif</option>
                    </select>
                  </div>
                </div>

                {/* Domisili: Kecamatan & Kelurahan */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Domisili Kecamatan <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formPemuda.kecamatan}
                      onChange={(e) => {
                        const kec = e.target.value as KecamatanKotaCirebon;
                        setFormPemuda({
                          ...formPemuda,
                          kecamatan: kec,
                          kelurahan: KELURAHAN_PER_KECAMATAN[kec][0] || ''
                        });
                      }}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                    >
                      {DAFTAR_KECAMATAN.map((kec) => (
                        <option key={kec} value={kec}>
                          Kecamatan {kec}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Kelurahan <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formPemuda.kelurahan}
                      onChange={(e) => setFormPemuda({ ...formPemuda, kelurahan: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                    >
                      {KELURAHAN_PER_KECAMATAN[formPemuda.kecamatan]?.map((kel) => (
                        <option key={kel} value={kel}>
                          Kelurahan {kel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Bidang Minat & Organisasi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Bidang Minat Utama
                    </label>
                    <select
                      value={formPemuda.bidang_minat}
                      onChange={(e) => setFormPemuda({ ...formPemuda, bidang_minat: e.target.value as BidangMinat })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                    >
                      <option value="Kewirausahaan">Kewirausahaan & Bisnis</option>
                      <option value="Seni & Budaya">Seni & Budaya</option>
                      <option value="Teknologi & Inovasi">Teknologi & Inovasi Digital</option>
                      <option value="Sosial & Relawan">Sosial & Kemanusiaan</option>
                      <option value="Kepemimpinan & Organisasi">Kepemimpinan & Organisasi</option>
                      <option value="Olahraga">Olahraga & Kebugaran</option>
                      <option value="Keagamaan">Keagamaan</option>
                      <option value="Lingkungan Hidup">Lingkungan Hidup & Green Economy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Organisasi / Komunitas Pemuda
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Karang Taruna Kelurahan, KNPI, HIPMI, Sanggar Sintren"
                      value={formPemuda.organisasi_komunitas}
                      onChange={(e) => setFormPemuda({ ...formPemuda, organisasi_komunitas: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Status Prestasi */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Riwayat Prestasi Pemuda
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="status_prestasi"
                        checked={formPemuda.status_prestasi === 'Belum'}
                        onChange={() => setFormPemuda({ ...formPemuda, status_prestasi: 'Belum' })}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span>Belum Ada Prestasi Khusus</span>
                    </label>
                    <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="status_prestasi"
                        checked={formPemuda.status_prestasi === 'Pernah Berprestasi'}
                        onChange={() => setFormPemuda({ ...formPemuda, status_prestasi: 'Pernah Berprestasi' })}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="font-semibold text-amber-700 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        Pernah Berprestasi (Tingkat Kota / Prov / Nas)
                      </span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex justify-end">
                  <button
                    type="submit"
                    disabled={currentRole !== 'admin'}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center space-x-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Daftarkan Profil Pemuda</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Info Column for Pemuda */}
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 space-y-3">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <Flame className="w-4 h-4 text-emerald-600" />
                Database Kepemudaan Terintegrasi
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Setiap pemuda yang didaftarkan akan secara otomatis terhubung dengan modul Monev Kecamatan dan indeks partisipasi pemuda pada dashboard analitik pimpinan.
              </p>
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-800">
                <strong>Format Kode:</strong> <code className="font-mono font-bold">PMD-CRB-XXXX</code> dibuat otomatis dan unik untuk setiap entri baru.
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('pemuda')}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Buka Database Kepemudaan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
