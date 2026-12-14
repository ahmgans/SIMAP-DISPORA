import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Trophy,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  X,
  Check,
  Download,
  Users,
  Medal,
  Dumbbell
} from 'lucide-react';
import { KegiatanOlahraga, KecamatanKotaCirebon, StatusKegiatan } from '../../types';
import { DAFTAR_KECAMATAN } from '../../data/referenceData';
import { exportToCSV } from '../../utils/exportUtils';
import { hitungPersentasePartisipasi } from '../../utils/calculations';

export const DataKeolahragaanList: React.FC = () => {
  const { kegiatanOlahragaList, caborList, currentRole, addKegiatanOlahraga, updateKegiatanOlahraga, deleteKegiatanOlahraga } = useApp();

  const [search, setSearch] = useState('');
  const [filterCabor, setFilterCabor] = useState<string>('Semua');
  const [filterKecamatan, setFilterKecamatan] = useState<string>('Semua');
  const [filterKategori, setFilterKategori] = useState<string>('Semua');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKor, setEditingKor] = useState<KegiatanOlahraga | null>(null);

  const [formData, setFormData] = useState({
    nama_kegiatan: '',
    cabor: 'Bulu Tangkis',
    kategori_event: 'Kejuaraan Kota' as KegiatanOlahraga['kategori_event'],
    kecamatan: 'Kesambi' as KecamatanKotaCirebon,
    lokasi: '',
    tanggal: new Date().toISOString().split('T')[0],
    jumlah_peserta: 120,
    jumlah_peserta_perempuan: 60,
    jumlah_peserta_laki_laki: 60,
    jumlah_peserta_pemuda: 105,
    jumlah_atlet: 80,
    jumlah_atlet_perempuan: 40,
    jumlah_atlet_laki_laki: 40,
    tingkat_kegiatan: 'Kota' as KegiatanOlahraga['tingkat_kegiatan'],
    hasil_prestasi: '',
    status: 'Terlaksana' as StatusKegiatan,
    keterangan: ''
  });

  const openAddModal = () => {
    setEditingKor(null);
    setFormData({
      nama_kegiatan: '',
      cabor: 'Bulu Tangkis',
      kategori_event: 'Kejuaraan Kota',
      kecamatan: 'Kesambi',
      lokasi: 'Sport Hall Bima Cirebon',
      tanggal: '2025-08-15',
      jumlah_peserta: 150,
      jumlah_peserta_perempuan: 75,
      jumlah_peserta_laki_laki: 75,
      jumlah_peserta_pemuda: 135,
      jumlah_atlet: 100,
      jumlah_atlet_perempuan: 50,
      jumlah_atlet_laki_laki: 50,
      tingkat_kegiatan: 'Kota',
      hasil_prestasi: '',
      status: 'Terlaksana',
      keterangan: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (kor: KegiatanOlahraga) => {
    setEditingKor(kor);
    setFormData({
      nama_kegiatan: kor.nama_kegiatan,
      cabor: kor.cabor,
      kategori_event: kor.kategori_event,
      kecamatan: kor.kecamatan,
      lokasi: kor.lokasi,
      tanggal: kor.tanggal,
      jumlah_peserta: kor.jumlah_peserta,
      jumlah_peserta_perempuan: kor.jumlah_peserta_perempuan,
      jumlah_peserta_laki_laki: kor.jumlah_peserta_laki_laki,
      jumlah_peserta_pemuda: kor.jumlah_peserta_pemuda,
      jumlah_atlet: kor.jumlah_atlet,
      jumlah_atlet_perempuan: kor.jumlah_atlet_perempuan,
      jumlah_atlet_laki_laki: kor.jumlah_atlet_laki_laki,
      tingkat_kegiatan: kor.tingkat_kegiatan,
      hasil_prestasi: kor.hasil_prestasi,
      status: kor.status,
      keterangan: kor.keterangan
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama_kegiatan.trim() || !formData.lokasi.trim()) {
      alert('Mohon isi nama event dan lokasi.');
      return;
    }
    if (formData.jumlah_peserta_perempuan + formData.jumlah_peserta_laki_laki > formData.jumlah_peserta) {
      alert('Jumlah peserta perempuan dan laki-laki tidak boleh melebihi total peserta.');
      return;
    }
    if (formData.jumlah_atlet_perempuan + formData.jumlah_atlet_laki_laki > formData.jumlah_atlet) {
      alert('Jumlah atlet perempuan dan laki-laki tidak boleh melebihi total atlet.');
      return;
    }

    if (editingKor) {
      updateKegiatanOlahraga(editingKor.id_kegiatan_olahraga, formData);
    } else {
      addKegiatanOlahraga(formData);
    }
    setIsModalOpen(false);
  };

  const filteredData = kegiatanOlahragaList.filter((kor) => {
    const matchSearch =
      kor.nama_kegiatan.toLowerCase().includes(search.toLowerCase()) ||
      kor.lokasi.toLowerCase().includes(search.toLowerCase()) ||
      kor.cabor.toLowerCase().includes(search.toLowerCase()) ||
      kor.hasil_prestasi.toLowerCase().includes(search.toLowerCase());

    const matchCabor = filterCabor === 'Semua' || kor.cabor === filterCabor;
    const matchKecamatan = filterKecamatan === 'Semua' || kor.kecamatan === filterKecamatan;
    const matchKategori = filterKategori === 'Semua' || kor.kategori_event === filterKategori;

    return matchSearch && matchCabor && matchKecamatan && matchKategori;
  });

  const handleExportCSV = () => {
    const rows = filteredData.map((k) => ({
      ID_Olahraga: k.id_kegiatan_olahraga,
      Nama_Event: k.nama_kegiatan,
      Cabang_Olahraga: k.cabor,
      Kategori: k.kategori_event,
      Kecamatan: k.kecamatan,
      Lokasi: k.lokasi,
      Tanggal: k.tanggal,
      Total_Peserta: k.jumlah_peserta,
      Peserta_Pemuda: k.jumlah_peserta_pemuda,
      Jumlah_Atlet: k.jumlah_atlet,
      Peserta_Perempuan: k.jumlah_peserta_perempuan,
      Peserta_Laki_Laki: k.jumlah_peserta_laki_laki,
      Atlet_Perempuan: k.jumlah_atlet_perempuan,
      Atlet_Laki_Laki: k.jumlah_atlet_laki_laki,
      Tingkat: k.tingkat_kegiatan,
      Hasil_Prestasi: k.hasil_prestasi,
      Status: k.status
    }));
    exportToCSV(`Data_Keolahragaan_DISPORA_Cirebon_${new Date().toISOString().split('T')[0]}`, rows);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Modul Keolahragaan
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Data Event & Pembinaan Olahraga Kota Cirebon
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Kompetisi, kejuaraan kota, dan pembinaan atlet berprestasi berdasarkan cabang olahraga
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
              onClick={openAddModal}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Event Olahraga</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Cari Event Olahraga</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Nama turnamen, cabor, lokasi..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Cabang Olahraga (Cabor)</label>
            <select
              value={filterCabor}
              onChange={(e) => setFilterCabor(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Cabor ({caborList.length} Cabang)</option>
              {caborList.map((c) => (
                <option key={c.id_cabor} value={c.nama_cabor}>{c.nama_cabor}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Kecamatan</label>
            <select
              value={filterKecamatan}
              onChange={(e) => setFilterKecamatan(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Kecamatan</option>
              {DAFTAR_KECAMATAN.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Kategori Event</label>
            <select
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Kejuaraan Kota">Kejuaraan Kota</option>
              <option value="Pembinaan Atlet">Pembinaan Atlet</option>
              <option value="Pekan Olahraga">Pekan Olahraga</option>
              <option value="Turnamen Terbuka">Turnamen Terbuka</option>
              <option value="Festival Olahraga">Festival Olahraga</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            Daftar Kegiatan Olahraga ({filteredData.length} event)
          </span>
          <span className="text-[11px] text-slate-400">
            *Sinkronisasi data Pengcab & DISPORA Kota Cirebon
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Nama Event & Cabor</th>
                <th className="py-3 px-4">Kategori & Tingkat</th>
                <th className="py-3 px-4">Lokasi & Tanggal</th>
                <th className="py-3 px-4 text-right">Peserta / Atlet</th>
                <th className="py-3 px-4">Hasil & Prestasi</th>
                <th className="py-3 px-4 text-center">Status</th>
                {currentRole === 'admin' && <th className="py-3 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Tidak ada agenda olahraga yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredData.map((kor) => (
                  <tr key={kor.id_kegiatan_olahraga} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{kor.nama_kegiatan}</div>
                      <div className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1 mt-0.5">
                        <Dumbbell className="w-3 h-3" />
                        <span>Cabor: {kor.cabor}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">{kor.kategori_event}</div>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-medium">
                        Tingkat {kor.tingkat_kegiatan}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">{kor.lokasi}</div>
                      <div className="text-[11px] text-slate-500">Kec. {kor.kecamatan} • {kor.tanggal}</div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      <div className="font-bold text-slate-900">{kor.jumlah_peserta} total ({kor.jumlah_peserta_pemuda} pemuda)</div>
                      <div className="text-[10px] text-slate-500">Peserta: {kor.jumlah_peserta_perempuan} perempuan • {kor.jumlah_peserta_laki_laki} laki-laki</div>
                      <div className="text-[10px] text-amber-700 font-semibold">{kor.jumlah_atlet} atlet: {kor.jumlah_atlet_perempuan} perempuan • {kor.jumlah_atlet_laki_laki} laki-laki</div>
                    </td>
                    <td className="py-3 px-4 max-w-xs text-slate-600 text-[11px]">
                      {kor.hasil_prestasi || '-'}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                        {kor.status}
                      </span>
                    </td>
                    {currentRole === 'admin' && (
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => openEditModal(kor)}
                            className="p-1 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Hapus event olahraga ${kor.nama_kegiatan}?`)) {
                                deleteKegiatanOlahraga(kor.id_kegiatan_olahraga);
                              }
                            }}
                            className="p-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingKor ? 'Ubah Event Keolahragaan' : 'Tambah Event Keolahragaan Baru'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Event / Kompetisi Olahraga</label>
                <input
                  type="text"
                  placeholder="Contoh: Kejurkot Bulu Tangkis Walikota Cup 2025"
                  value={formData.nama_kegiatan}
                  onChange={(e) => setFormData({ ...formData, nama_kegiatan: e.target.value })}
                  required
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Cabang Olahraga (Cabor)</label>
                  <select
                    value={formData.cabor}
                    onChange={(e) => setFormData({ ...formData, cabor: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {caborList.map((c) => (
                      <option key={c.id_cabor} value={c.nama_cabor}>{c.nama_cabor}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kategori Event</label>
                  <select
                    value={formData.kategori_event}
                    onChange={(e) => setFormData({ ...formData, kategori_event: e.target.value as KegiatanOlahraga['kategori_event'] })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Kejuaraan Kota">Kejuaraan Kota</option>
                    <option value="Pembinaan Atlet">Pembinaan Atlet</option>
                    <option value="Pekan Olahraga">Pekan Olahraga</option>
                    <option value="Turnamen Terbuka">Turnamen Terbuka</option>
                    <option value="Festival Olahraga">Festival Olahraga</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kecamatan</label>
                  <select
                    value={formData.kecamatan}
                    onChange={(e) => setFormData({ ...formData, kecamatan: e.target.value as KecamatanKotaCirebon })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {DAFTAR_KECAMATAN.map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Lokasi Venue / GOR</label>
                  <input
                    type="text"
                    placeholder="Contoh: GOR Bima Sport Hall"
                    value={formData.lokasi}
                    onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                  <div className="mb-3">
                    <h4 className="text-xs font-bold text-emerald-900">Rincian Peserta</h4>
                    <p className="text-[10px] text-emerald-700">Total peserta berdasarkan jenis kelamin</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-2">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Total Peserta</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.jumlah_peserta}
                        onChange={(e) => setFormData({ ...formData, jumlah_peserta: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Perempuan</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.jumlah_peserta_perempuan}
                        onChange={(e) => setFormData({ ...formData, jumlah_peserta_perempuan: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Laki-laki</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.jumlah_peserta_laki_laki}
                        onChange={(e) => setFormData({ ...formData, jumlah_peserta_laki_laki: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3">
                  <div className="mb-3">
                    <h4 className="text-xs font-bold text-amber-900">Rincian Atlet</h4>
                    <p className="text-[10px] text-amber-700">Total atlet berdasarkan jenis kelamin</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-2">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Total Atlet</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.jumlah_atlet}
                        onChange={(e) => setFormData({ ...formData, jumlah_atlet: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Perempuan</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.jumlah_atlet_perempuan}
                        onChange={(e) => setFormData({ ...formData, jumlah_atlet_perempuan: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Laki-laki</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.jumlah_atlet_laki_laki}
                        onChange={(e) => setFormData({ ...formData, jumlah_atlet_laki_laki: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Peserta Pemuda</label>
                <input
                  type="number"
                  min="0"
                  value={formData.jumlah_peserta_pemuda}
                  onChange={(e) => setFormData({ ...formData, jumlah_peserta_pemuda: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hasil Pertandingan / Juara</label>
                <textarea
                  rows={2}
                  placeholder="Contoh: Juara umum diraih kontingen PB Bina Taruna"
                  value={formData.hasil_prestasi}
                  onChange={(e) => setFormData({ ...formData, hasil_prestasi: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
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
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold flex items-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Data Olahraga</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
