import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CalendarDays,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  X,
  Check,
  Download,
  Users,
  CheckCircle2,
  Clock,
  MapPin,
  Layers,
  Building2,
  Tag
} from 'lucide-react';
import {
  Kegiatan,
  StatusKegiatan,
  KecamatanKotaCirebon,
  BidangInduk,
  JenisLokasi
} from '../../types';
import { DAFTAR_KECAMATAN } from '../../data/referenceData';
import { exportToCSV } from '../../utils/exportUtils';
import { hitungPersentasePartisipasi } from '../../utils/calculations';

// Opsi 4 Bidang Induk & Klasifikasinya
const PILIHAN_BIDANG_INDUK: BidangInduk[] = [
  'Sekretariat',
  'Bidang Kepemudaan',
  'Bidang Keolahragaan',
  'Unit Pelaksana'
];

const KLASIFIKASI_PER_BIDANG_INDUK: Record<BidangInduk, string[]> = {
  'Sekretariat': [
    'Umum',
    'Kepegawaian',
    'BMD',
    'Program',
    'Keuangan'
  ],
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

interface DataKegiatanListProps {
  fixedBidang?: Kegiatan['bidang_utama'];
  onOpenInput?: () => void;
}

export const DataKegiatanList: React.FC<DataKegiatanListProps> = ({ fixedBidang, onOpenInput }) => {
  const { kegiatanList, caborList, currentRole, addKegiatan, updateKegiatan, deleteKegiatan } = useApp();
  const fixedBidangInduk: BidangInduk | undefined = fixedBidang === 'Kepemudaan'
    ? 'Bidang Kepemudaan'
    : fixedBidang === 'Keolahragaan'
      ? 'Bidang Keolahragaan'
      : undefined;
  const pageLabel = fixedBidang === 'Kepemudaan'
    ? 'Kegiatan Pemuda'
    : fixedBidang === 'Keolahragaan'
      ? 'Kegiatan Olahraga'
      : 'Agenda & Kegiatan DISPORA Kota Cirebon';

  const [search, setSearch] = useState('');
  const [filterBidangInduk, setFilterBidangInduk] = useState<string>('Semua');
  const [filterJenisLokasi, setFilterJenisLokasi] = useState<string>('Semua');
  const [filterKecamatan, setFilterKecamatan] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<string>('Semua');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKegiatan, setEditingKegiatan] = useState<Kegiatan | null>(null);

  const [formData, setFormData] = useState({
    nama_kegiatan: '',
    bidang_induk: 'Bidang Kepemudaan' as BidangInduk,
    klasifikasi_pilar: 'Pemberdayaan dan Pengembangan Pemuda',
    kategori_bentuk_kegiatan: 'Pelatihan Kewirausahaan Pemuda',
    jenis_lokasi: 'Dalam Kota' as JenisLokasi,
    lokasi: 'Gedung Pemuda Cirebon',
    lokasi_spesifik: '',
    kecamatan: 'Kesambi' as KecamatanKotaCirebon,
    tanggal_mulai: new Date().toISOString().split('T')[0],
    tanggal_selesai: new Date().toISOString().split('T')[0],
    jumlah_peserta: 100,
    jumlah_peserta_pemuda: 85,
    jumlah_peserta_perempuan: 50,
    jumlah_peserta_laki_laki: 50,
    cabor: 'Futsal',
    kategori_event: 'Kejuaraan Kota',
    jumlah_atlet: 0,
    jumlah_atlet_perempuan: 0,
    jumlah_atlet_laki_laki: 0,
    usia_responden: 22,
    status_kegiatan: 'Terlaksana' as StatusKegiatan,
    hasil_kegiatan: '',
    anggaran_sumber: 'APBD DISPORA 2026',
    keterangan: '',
    penanggung_jawab: 'Seksi Kewirausahaan'
  });

  const openAddModal = () => {
    const initialBidang = fixedBidangInduk || 'Bidang Kepemudaan';
    setEditingKegiatan(null);
    setFormData({
      nama_kegiatan: '',
      bidang_induk: initialBidang,
      klasifikasi_pilar: KLASIFIKASI_PER_BIDANG_INDUK[initialBidang][0],
      kategori_bentuk_kegiatan: '',
      jenis_lokasi: 'Dalam Kota',
      lokasi: 'Gedung Pemuda Cirebon',
      lokasi_spesifik: '',
      kecamatan: 'Kesambi',
      tanggal_mulai: new Date().toISOString().split('T')[0],
      tanggal_selesai: new Date().toISOString().split('T')[0],
      jumlah_peserta: 100,
      jumlah_peserta_pemuda: 85,
      jumlah_peserta_perempuan: 50,
      jumlah_peserta_laki_laki: 50,
      cabor: caborList[0]?.nama_cabor || 'Futsal',
      kategori_event: 'Kejuaraan Kota',
      jumlah_atlet: 0,
      jumlah_atlet_perempuan: 0,
      jumlah_atlet_laki_laki: 0,
      usia_responden: 22,
      status_kegiatan: 'Terlaksana',
      hasil_kegiatan: '',
      anggaran_sumber: 'APBD DISPORA TA 2026',
      keterangan: '',
      penanggung_jawab: 'DISPORA Kota Cirebon'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (k: Kegiatan) => {
    setEditingKegiatan(k);
    const bidangIndukValue: BidangInduk = k.bidang_induk || (
      k.bidang_utama === 'Keolahragaan' ? 'Bidang Keolahragaan' : 'Bidang Kepemudaan'
    );
    const klasifikasiValue = k.klasifikasi_pilar || (
      KLASIFIKASI_PER_BIDANG_INDUK[bidangIndukValue]?.[0] || 'Pemberdayaan dan Pengembangan Pemuda'
    );

    setFormData({
      nama_kegiatan: k.nama_kegiatan,
      bidang_induk: bidangIndukValue,
      klasifikasi_pilar: klasifikasiValue,
      kategori_bentuk_kegiatan: k.kategori_bentuk_kegiatan || k.kategori || '',
      jenis_lokasi: k.jenis_lokasi || (k.lokasi.includes('[Luar Kota]') ? 'Luar Kota' : 'Dalam Kota'),
      lokasi: k.lokasi.replace(' [Luar Kota]', ''),
      lokasi_spesifik: k.lokasi_spesifik || (k.lokasi.includes('[Luar Kota]') ? k.lokasi.replace(' [Luar Kota]', '') : ''),
      kecamatan: k.kecamatan,
      tanggal_mulai: k.tanggal_mulai,
      tanggal_selesai: k.tanggal_selesai,
      jumlah_peserta: k.jumlah_peserta,
      jumlah_peserta_pemuda: k.jumlah_peserta_pemuda,
      jumlah_peserta_perempuan: k.jumlah_peserta_perempuan || 0,
      jumlah_peserta_laki_laki: k.jumlah_peserta_laki_laki || 0,
      cabor: k.nama_cabor || 'Futsal',
      kategori_event: k.kategori_event || 'Kejuaraan Kota',
      jumlah_atlet: k.jumlah_atlet || 0,
      jumlah_atlet_perempuan: k.jumlah_atlet_perempuan || 0,
      jumlah_atlet_laki_laki: k.jumlah_atlet_laki_laki || 0,
      usia_responden: k.usia_responden || 22,
      status_kegiatan: k.status_kegiatan,
      hasil_kegiatan: k.hasil_kegiatan,
      anggaran_sumber: k.anggaran_sumber || 'APBD DISPORA',
      keterangan: k.keterangan || '',
      penanggung_jawab: k.penanggung_jawab
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama_kegiatan.trim()) {
      alert('Mohon isi nama kegiatan.');
      return;
    }
    if (formData.bidang_induk === 'Bidang Keolahragaan' && formData.jumlah_atlet_perempuan + formData.jumlah_atlet_laki_laki > formData.jumlah_atlet) {
      alert('Jumlah atlet perempuan dan laki-laki tidak boleh melebihi total atlet.');
      return;
    }
    if (formData.bidang_induk === 'Bidang Keolahragaan' && formData.jumlah_peserta_perempuan + formData.jumlah_peserta_laki_laki !== formData.jumlah_peserta) {
      alert('Jumlah peserta perempuan dan laki-laki harus sama dengan total peserta.');
      return;
    }
    if (formData.bidang_induk === 'Bidang Keolahragaan' && formData.jumlah_atlet_perempuan + formData.jumlah_atlet_laki_laki !== formData.jumlah_atlet) {
      alert('Jumlah atlet perempuan dan laki-laki harus sama dengan total atlet.');
      return;
    }

    const finalLokasi = formData.jenis_lokasi === 'Luar Kota'
      ? `${formData.lokasi_spesifik.trim() || formData.lokasi.trim()} [Luar Kota]`
      : formData.lokasi.trim();

    const payloadToSave: Partial<Kegiatan> = {
      nama_kegiatan: formData.nama_kegiatan,
      bidang_induk: formData.bidang_induk,
      bidang_utama: formData.bidang_induk === 'Bidang Keolahragaan' ? 'Keolahragaan' : 'Kepemudaan',
      klasifikasi_pilar: formData.klasifikasi_pilar,
      kategori_bentuk_kegiatan: formData.kategori_bentuk_kegiatan,
      kategori: formData.kategori_bentuk_kegiatan || formData.klasifikasi_pilar,
      jenis_lokasi: formData.jenis_lokasi,
      lokasi: finalLokasi,
      lokasi_spesifik: formData.jenis_lokasi === 'Luar Kota' ? formData.lokasi_spesifik : undefined,
      kecamatan: formData.kecamatan,
      tanggal_mulai: formData.tanggal_mulai,
      tanggal_selesai: formData.tanggal_selesai,
      jumlah_peserta: formData.jumlah_peserta,
      jumlah_peserta_pemuda: formData.jumlah_peserta_pemuda,
      jumlah_peserta_perempuan: formData.jumlah_peserta_perempuan,
      jumlah_peserta_laki_laki: formData.jumlah_peserta_laki_laki,
      nama_cabor: formData.bidang_induk === 'Bidang Keolahragaan' ? formData.cabor : undefined,
      kategori_event: formData.bidang_induk === 'Bidang Keolahragaan' ? formData.kategori_event : undefined,
      jumlah_atlet: formData.bidang_induk === 'Bidang Keolahragaan' ? formData.jumlah_atlet : undefined,
      jumlah_atlet_perempuan: formData.bidang_induk === 'Bidang Keolahragaan' ? formData.jumlah_atlet_perempuan : undefined,
      jumlah_atlet_laki_laki: formData.bidang_induk === 'Bidang Keolahragaan' ? formData.jumlah_atlet_laki_laki : undefined,
      usia_responden: formData.usia_responden,
      status_kegiatan: formData.status_kegiatan,
      hasil_kegiatan: formData.hasil_kegiatan,
      anggaran_sumber: formData.anggaran_sumber,
      keterangan: formData.keterangan,
      penanggung_jawab: formData.penanggung_jawab,
      waktu_input: editingKegiatan?.waktu_input || new Date().toISOString().replace('T', ' ').substring(0, 16),
      user_input: editingKegiatan?.user_input || (currentRole === 'admin' ? 'Administrator DISPORA' : 'Pimpinan DISPORA')
    };

    if (editingKegiatan) {
      updateKegiatan(editingKegiatan.id_kegiatan, payloadToSave);
    } else {
      addKegiatan(payloadToSave as any);
    }
    setIsModalOpen(false);
  };

  const filteredKegiatan = kegiatanList.filter((k) => {
    const searchLower = search.toLowerCase();
    const matchSearch =
      k.nama_kegiatan.toLowerCase().includes(searchLower) ||
      k.lokasi.toLowerCase().includes(searchLower) ||
      (k.kategori_bentuk_kegiatan && k.kategori_bentuk_kegiatan.toLowerCase().includes(searchLower)) ||
      (k.klasifikasi_pilar && k.klasifikasi_pilar.toLowerCase().includes(searchLower)) ||
      k.kategori.toLowerCase().includes(searchLower) ||
      k.penanggung_jawab.toLowerCase().includes(searchLower);

    const actualBidangInduk = k.bidang_induk || (
      k.bidang_utama === 'Keolahragaan' ? 'Bidang Keolahragaan' : 'Bidang Kepemudaan'
    );
    const matchBidangInduk = filterBidangInduk === 'Semua' || actualBidangInduk === filterBidangInduk;
    const matchFixedBidang = !fixedBidangInduk || actualBidangInduk === fixedBidangInduk;

    const actualJenisLokasi = k.jenis_lokasi || (k.lokasi.includes('[Luar Kota]') ? 'Luar Kota' : 'Dalam Kota');
    const matchJenisLokasi = filterJenisLokasi === 'Semua' || actualJenisLokasi === filterJenisLokasi;

    const matchKecamatan = filterKecamatan === 'Semua' || k.kecamatan === filterKecamatan;
    const matchStatus = filterStatus === 'Semua' || k.status_kegiatan === filterStatus;

    return matchSearch && matchBidangInduk && matchFixedBidang && matchJenisLokasi && matchKecamatan && matchStatus;
  });

  const handleExportCSV = () => {
    const rows = filteredKegiatan.map((k) => {
      const actualBidangInduk = k.bidang_induk || (
        k.bidang_utama === 'Keolahragaan' ? 'Bidang Keolahragaan' : 'Bidang Kepemudaan'
      );
      const actualJenisLokasi = k.jenis_lokasi || (k.lokasi.includes('[Luar Kota]') ? 'Luar Kota' : 'Dalam Kota');

      return {
        ID_Kegiatan: k.id_kegiatan,
        Waktu_Input: k.waktu_input || k.created_at || '-',
        User_Input: k.user_input || 'Admin',
        Nama_Kegiatan: k.nama_kegiatan,
        Bidang_Induk: actualBidangInduk,
        Klasifikasi_Pilar: k.klasifikasi_pilar || k.bidang_kegiatan || '-',
        Bentuk_Kegiatan: k.kategori_bentuk_kegiatan || k.kategori || '-',
        Jenis_Lokasi: actualJenisLokasi,
        Lokasi: k.lokasi,
        Kecamatan: k.kecamatan,
        Tanggal_Mulai: k.tanggal_mulai,
        Tanggal_Selesai: k.tanggal_selesai,
        Total_Peserta: k.jumlah_peserta,
        Usia_Responden: k.usia_responden || '-',
        Status: k.status_kegiatan,
        Penanggung_Jawab: k.penanggung_jawab,
        Sumber_Anggaran: k.anggaran_sumber || '-'
      };
    });
    exportToCSV(`Data_Kegiatan_SIMAP_DISPORA_${new Date().toISOString().split('T')[0]}`, rows);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            {fixedBidang ? `Bidang ${fixedBidang}` : 'Modul Data Kegiatan SIMAP DISPORA'}
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Daftar {pageLabel}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {fixedBidang
              ? `Data telah difilter khusus untuk Bidang ${fixedBidang}.`
              : 'Mencakup 4 Bidang Induk: Sekretariat, Bidang Kepemudaan, Bidang Keolahragaan, dan Unit Pelaksana'}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor CSV</span>
          </button>
          {currentRole === 'admin' && (
            <button
              onClick={onOpenInput || openAddModal}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Input Kegiatan</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar Sesuai Struktur Baru */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${fixedBidang ? 'lg:grid-cols-4' : 'lg:grid-cols-5'}`}>
          {/* Search */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Cari Kegiatan</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Nama kegiatan, bentuk, panitia..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Filter 4 Bidang Induk */}
          {!fixedBidang && <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Bidang Induk</label>
            <select
              value={filterBidangInduk}
              onChange={(e) => setFilterBidangInduk(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium"
            >
              <option value="Semua">Semua 4 Bidang Induk</option>
              {PILIHAN_BIDANG_INDUK.map((bidang) => (
                <option key={bidang} value={bidang}>{bidang}</option>
              ))}
            </select>
          </div>}

          {/* Filter Jenis Lokasi */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Jenis Lokasi</label>
            <select
              value={filterJenisLokasi}
              onChange={(e) => setFilterJenisLokasi(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              <option value="Semua">Semua Lokasi</option>
              <option value="Dalam Kota">Dalam Kota (Cirebon)</option>
              <option value="Luar Kota">Luar Kota</option>
            </select>
          </div>

          {/* Filter Kecamatan */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Kecamatan Cirebon</label>
            <select
              value={filterKecamatan}
              onChange={(e) => setFilterKecamatan(e.target.value)}
              disabled={filterJenisLokasi === 'Luar Kota'}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden disabled:opacity-50"
            >
              <option value="Semua">Semua Kecamatan</option>
              {DAFTAR_KECAMATAN.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>

          {/* Filter Status */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Status Kegiatan</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            >
              <option value="Semua">Semua Status</option>
              <option value="Terlaksana">Terlaksana</option>
              <option value="Sedang Berjalan">Sedang Berjalan</option>
              <option value="Direncanakan">Direncanakan</option>
              <option value="Dibatalkan">Dibatalkan</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Data Kegiatan */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">
              Daftar Kegiatan ({filteredKegiatan.length} agenda)
            </span>
          </div>
          <span className="text-[11px] text-slate-400">
            *Klasifikasi hierarki per Bidang Induk, bentuk kegiatan teks bebas, & usia responden
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Nama Kegiatan & Bentuk</th>
                <th className="py-3 px-4">Bidang Induk & Klasifikasi</th>
                <th className="py-3 px-4">Lokasi & Jenis</th>
                <th className="py-3 px-4">Waktu Pelaksanaan</th>
                <th className="py-3 px-4 text-center">Peserta / Responden</th>
                <th className="py-3 px-4 text-center">Status</th>
                {currentRole === 'admin' && <th className="py-3 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredKegiatan.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Tidak ada agenda kegiatan yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredKegiatan.map((k) => {
                  const actualBidangInduk = k.bidang_induk || (
                    k.bidang_utama === 'Keolahragaan' ? 'Bidang Keolahragaan' : 'Bidang Kepemudaan'
                  );
                  const actualKlasifikasi = k.klasifikasi_pilar || k.bidang_kegiatan || '-';
                  const actualBentuk = k.kategori_bentuk_kegiatan || k.kategori || '-';
                  const isLuarKota = k.jenis_lokasi === 'Luar Kota' || k.lokasi.includes('[Luar Kota]');

                  return (
                    <tr key={k.id_kegiatan} className="hover:bg-slate-50/80 transition-colors">
                      {/* Nama Kegiatan & Bentuk Manual */}
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-bold text-slate-900 leading-snug">{k.nama_kegiatan}</div>
                        <div className="text-[11px] text-slate-600 mt-1 flex items-center space-x-1.5 flex-wrap">
                          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium border border-slate-200">
                            {actualBentuk}
                          </span>
                          <span className="text-[10px] text-slate-400">• PJ: {k.penanggung_jawab}</span>
                        </div>
                        {k.waktu_input && (
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                            Diinput: {k.waktu_input} {k.user_input && `oleh ${k.user_input}`}
                          </div>
                        )}
                      </td>

                      {/* Bidang Induk & Klasifikasi / Pilar */}
                      <td className="py-3 px-4">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                            actualBidangInduk === 'Sekretariat'
                              ? 'bg-purple-50 text-purple-700 border-purple-200'
                              : actualBidangInduk === 'Bidang Kepemudaan'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : actualBidangInduk === 'Bidang Keolahragaan'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          {actualBidangInduk}
                        </span>
                        <div className="text-[11px] text-slate-700 font-medium mt-1">
                          {actualKlasifikasi}
                        </div>
                      </td>

                      {/* Lokasi & Jenis Lokasi */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-1.5 mb-0.5">
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                              isLuarKota
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {isLuarKota ? 'Luar Kota' : 'Dalam Kota'}
                          </span>
                          {!isLuarKota && (
                            <span className="text-[10px] text-slate-500">
                              Kec. {k.kecamatan}
                            </span>
                          )}
                        </div>
                        <div className="font-medium text-slate-800 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="line-clamp-1">{k.lokasi}</span>
                        </div>
                      </td>

                      {/* Waktu Pelaksanaan */}
                      <td className="py-3 px-4 whitespace-nowrap text-slate-700">
                        <div className="flex items-center space-x-1 font-mono text-[11px]">
                          <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                          <span>{k.tanggal_mulai}</span>
                        </div>
                        {k.tanggal_mulai !== k.tanggal_selesai && (
                          <div className="text-[10px] text-slate-400 font-mono pl-4">
                            s/d {k.tanggal_selesai}
                          </div>
                        )}
                      </td>

                      {/* Peserta & Usia Responden */}
                      <td className="py-3 px-4 text-center">
                        <div className="font-bold text-slate-900 font-mono">
                          {k.jumlah_peserta} Orang
                        </div>
                        <div className="text-[11px] text-blue-700 font-semibold mt-0.5">
                          Usia Responden: {k.usia_responden || 22} Thn
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                            k.status_kegiatan === 'Terlaksana'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : k.status_kegiatan === 'Sedang Berjalan'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : k.status_kegiatan === 'Direncanakan'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          {k.status_kegiatan}
                        </span>
                      </td>

                      {/* Aksi Admin */}
                      {currentRole === 'admin' && (
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end space-x-1.5">
                            <button
                              onClick={() => openEditModal(k)}
                              className="p-1 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="Edit Rincian Kegiatan"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Hapus kegiatan ${k.nama_kegiatan}?`)) {
                                  deleteKegiatan(k.id_kegiatan);
                                }
                              }}
                              className="p-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                              title="Hapus Kegiatan"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit Agenda Kegiatan */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">
                  {editingKegiatan ? 'Perbarui Data Kegiatan' : 'Tambah Data Kegiatan Baru'}
                </h3>
                <p className="text-[11px] text-slate-400">
                  Struktur Klasifikasi SIMAP DISPORA Kota Cirebon
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
              {/* Nama Kegiatan */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Kegiatan / Agenda <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Pelatihan Kewirausahaan Pemuda Pesisir"
                  value={formData.nama_kegiatan}
                  onChange={(e) => setFormData({ ...formData, nama_kegiatan: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
                />
              </div>

              {/* Bidang Induk & Klasifikasi / Pilar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Bidang Induk <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.bidang_induk}
                    disabled={Boolean(fixedBidangInduk)}
                    onChange={(e) => {
                      const newBidang = e.target.value as BidangInduk;
                      const availableKlasifikasi = KLASIFIKASI_PER_BIDANG_INDUK[newBidang] || [];
                      setFormData({
                        ...formData,
                        bidang_induk: newBidang,
                        klasifikasi_pilar: availableKlasifikasi[0] || ''
                      });
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {PILIHAN_BIDANG_INDUK.map((bidang) => (
                      <option key={bidang} value={bidang}>{bidang}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Klasifikasi / Pilar <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.klasifikasi_pilar}
                    onChange={(e) => setFormData({ ...formData, klasifikasi_pilar: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-800"
                  >
                    {(KLASIFIKASI_PER_BIDANG_INDUK[formData.bidang_induk] || []).map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Kategori Bentuk Kegiatan (MANUAL INPUT TEXT) */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Kategori Bentuk Kegiatan <span className="text-blue-600 font-normal">(Input Manual / Bebas)</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Pelatihan, Bimbingan Teknis, Turnamen, Sosialisasi, Rapat Koordinasi, dll."
                  value={formData.kategori_bentuk_kegiatan}
                  onChange={(e) => setFormData({ ...formData, kategori_bentuk_kegiatan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800"
                />
              </div>

              {formData.bidang_induk === 'Bidang Keolahragaan' && (
                <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/40 p-3">
                  <div>
                    <h4 className="text-xs font-bold text-amber-900">Data Khusus Kegiatan Olahraga</h4>
                    <p className="text-[10px] text-amber-700">Lengkapi cabor dan rincian peserta atau atlet berdasarkan jenis kelamin.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Cabang Olahraga</label>
                      <select
                        value={formData.cabor}
                        onChange={(e) => setFormData({ ...formData, cabor: e.target.value })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                      >
                        {caborList.map((cabor) => <option key={cabor.id_cabor} value={cabor.nama_cabor}>{cabor.nama_cabor}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Kategori Event</label>
                      <select
                        value={formData.kategori_event}
                        onChange={(e) => setFormData({ ...formData, kategori_event: e.target.value })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                      >
                        <option>Kejuaraan Kota</option>
                        <option>Pembinaan Atlet</option>
                        <option>Pekan Olahraga</option>
                        <option>Turnamen Terbuka</option>
                        <option>Festival Olahraga</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Total Atlet</label>
                      <input type="number" min={0} value={formData.jumlah_atlet} onChange={(e) => setFormData({ ...formData, jumlah_atlet: parseInt(e.target.value) || 0 })} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Atlet Perempuan</label>
                      <input type="number" min={0} value={formData.jumlah_atlet_perempuan} onChange={(e) => setFormData({ ...formData, jumlah_atlet_perempuan: parseInt(e.target.value) || 0 })} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Atlet Laki-laki</label>
                      <input type="number" min={0} value={formData.jumlah_atlet_laki_laki} onChange={(e) => setFormData({ ...formData, jumlah_atlet_laki_laki: parseInt(e.target.value) || 0 })} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden" />
                    </div>
                  </div>
                </div>
              )}

              {/* Lokasi & Jenis Lokasi (Dalam Kota vs Luar Kota) */}
              <div className="space-y-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">Jenis Lokasi:</span>
                  <div className="flex items-center space-x-1 bg-white p-0.5 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, jenis_lokasi: 'Dalam Kota' })}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                        formData.jenis_lokasi === 'Dalam Kota'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Dalam Kota
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, jenis_lokasi: 'Luar Kota' })}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                        formData.jenis_lokasi === 'Luar Kota'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Luar Kota
                    </button>
                  </div>
                </div>

                {formData.jenis_lokasi === 'Dalam Kota' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Kecamatan Kota Cirebon</label>
                      <select
                        value={formData.kecamatan}
                        onChange={(e) => setFormData({ ...formData, kecamatan: e.target.value as KecamatanKotaCirebon })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      >
                        {DAFTAR_KECAMATAN.map((k) => (
                          <option key={k} value={k}>Kecamatan {k}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Lokasi Gedung / Tempat</label>
                      <input
                        type="text"
                        placeholder="Contoh: Gedung Pemuda Cirebon"
                        value={formData.lokasi}
                        onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                        required
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Lokasi / Alamat Spesifik (Luar Kota) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Gedung Sate Bandung / Kab. Kuningan / Jatinangor"
                      value={formData.lokasi_spesifik}
                      onChange={(e) => setFormData({ ...formData, lokasi_spesifik: e.target.value, lokasi: e.target.value })}
                      required
                      className="w-full px-3 py-1.5 bg-white border border-rose-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>
                )}
              </div>

              {/* Tanggal Mulai & Selesai */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    value={formData.tanggal_mulai}
                    onChange={(e) => setFormData({ ...formData, tanggal_mulai: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tanggal Selesai</label>
                  <input
                    type="date"
                    value={formData.tanggal_selesai}
                    onChange={(e) => setFormData({ ...formData, tanggal_selesai: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Total Peserta & Usia Responden (NUMERIC INPUT) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jumlah Peserta Total</label>
                  <input
                    type="number"
                    min={1}
                    value={formData.jumlah_peserta}
                    onChange={(e) => setFormData({ ...formData, jumlah_peserta: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Usia Responden (Tahun)
                  </label>
                  <input
                    type="number"
                    min={1}
                    placeholder="Contoh: 22"
                    value={formData.usia_responden}
                    onChange={(e) => setFormData({ ...formData, usia_responden: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold"
                  />
                </div>
              </div>

              {formData.bidang_induk === 'Bidang Keolahragaan' && (
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Peserta Perempuan</label>
                    <input type="number" min={0} value={formData.jumlah_peserta_perempuan} onChange={(e) => setFormData({ ...formData, jumlah_peserta_perempuan: parseInt(e.target.value) || 0 })} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-hidden" />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Peserta Laki-laki</label>
                    <input type="number" min={0} value={formData.jumlah_peserta_laki_laki} onChange={(e) => setFormData({ ...formData, jumlah_peserta_laki_laki: parseInt(e.target.value) || 0 })} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-hidden" />
                  </div>
                </div>
              )}

              {/* Status Pelaksanaan & Penanggung Jawab */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status Pelaksanaan</label>
                  <select
                    value={formData.status_kegiatan}
                    onChange={(e) => setFormData({ ...formData, status_kegiatan: e.target.value as StatusKegiatan })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  >
                    <option value="Terlaksana">Terlaksana</option>
                    <option value="Sedang Berjalan">Sedang Berjalan</option>
                    <option value="Direncanakan">Direncanakan</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Penanggung Jawab</label>
                  <input
                    type="text"
                    value={formData.penanggung_jawab}
                    onChange={(e) => setFormData({ ...formData, penanggung_jawab: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Sumber Anggaran & Hasil */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Sumber Anggaran</label>
                <input
                  type="text"
                  placeholder="Contoh: APBD DISPORA TA 2026"
                  value={formData.anggaran_sumber}
                  onChange={(e) => setFormData({ ...formData, anggaran_sumber: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hasil & Output Kegiatan</label>
                <textarea
                  rows={2}
                  placeholder="Output dan dampak kegiatan bagi pemuda/olahraga Kota Cirebon"
                  value={formData.hasil_kegiatan}
                  onChange={(e) => setFormData({ ...formData, hasil_kegiatan: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
