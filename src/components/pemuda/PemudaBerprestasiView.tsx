import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  X,
  Check,
  Trophy,
  Download,
  Calendar
} from 'lucide-react';
import { Prestasi, TingkatPrestasi, KecamatanKotaCirebon } from '../../types';
import { DAFTAR_KECAMATAN } from '../../data/referenceData';
import { exportToCSV } from '../../utils/exportUtils';

export const PemudaBerprestasiView: React.FC = () => {
  const { prestasiList, currentRole, addPrestasi, updatePrestasi, deletePrestasi } = useApp();

  const [search, setSearch] = useState('');
  const [filterKecamatan, setFilterKecamatan] = useState<string>('Semua');
  const [filterBidang, setFilterBidang] = useState<string>('Semua');
  const [filterTingkat, setFilterTingkat] = useState<string>('Semua');
  const [filterTahun, setFilterTahun] = useState<string>('Semua');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrestasi, setEditingPrestasi] = useState<Prestasi | null>(null);

  const [formData, setFormData] = useState({
    nama_atlet_pemuda: '',
    kecamatan: 'Kejaksan' as KecamatanKotaCirebon,
    bidang: 'Olahraga' as Prestasi['bidang'],
    nama_prestasi: '',
    kejuaraan_event: '',
    tingkat: 'Kota' as TingkatPrestasi,
    peringkat: 'Juara 1' as Prestasi['peringkat'],
    tahun: new Date().getFullYear(),
    cabor_or_kategori: '',
    keterangan: ''
  });

  const openAddModal = () => {
    setEditingPrestasi(null);
    setFormData({
      nama_atlet_pemuda: '',
      kecamatan: 'Kejaksan',
      bidang: 'Olahraga',
      nama_prestasi: '',
      kejuaraan_event: '',
      tingkat: 'Kota',
      peringkat: 'Juara 1',
      tahun: 2025,
      cabor_or_kategori: '',
      keterangan: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (p: Prestasi) => {
    setEditingPrestasi(p);
    setFormData({
      nama_atlet_pemuda: p.nama_atlet_pemuda,
      kecamatan: p.kecamatan,
      bidang: p.bidang,
      nama_prestasi: p.nama_prestasi,
      kejuaraan_event: p.kejuaraan_event,
      tingkat: p.tingkat,
      peringkat: p.peringkat,
      tahun: p.tahun,
      cabor_or_kategori: p.cabor_or_kategori || '',
      keterangan: p.keterangan
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama_atlet_pemuda.trim() || !formData.nama_prestasi.trim() || !formData.kejuaraan_event.trim()) {
      alert('Mohon isi nama atlet/pemuda, nama prestasi, dan event kejuaraan.');
      return;
    }

    if (editingPrestasi) {
      updatePrestasi(editingPrestasi.id_prestasi, formData);
    } else {
      addPrestasi(formData);
    }
    setIsModalOpen(false);
  };

  const filteredPrestasi = prestasiList.filter((p) => {
    const matchSearch =
      p.nama_atlet_pemuda.toLowerCase().includes(search.toLowerCase()) ||
      p.nama_prestasi.toLowerCase().includes(search.toLowerCase()) ||
      p.kejuaraan_event.toLowerCase().includes(search.toLowerCase()) ||
      (p.cabor_or_kategori && p.cabor_or_kategori.toLowerCase().includes(search.toLowerCase()));

    const matchKecamatan = filterKecamatan === 'Semua' || p.kecamatan === filterKecamatan;
    const matchBidang = filterBidang === 'Semua' || p.bidang === filterBidang;
    const matchTingkat = filterTingkat === 'Semua' || p.tingkat === filterTingkat;
    const matchTahun = filterTahun === 'Semua' || p.tahun.toString() === filterTahun;

    return matchSearch && matchKecamatan && matchBidang && matchTingkat && matchTahun;
  });

  const availableYears = Array.from(new Set(prestasiList.map((p) => p.tahun))).sort((a: number, b: number) => b - a);

  const handleExportCSV = () => {
    const rows = filteredPrestasi.map((p) => ({
      ID_Prestasi: p.id_prestasi,
      Nama_Atlet_Pemuda: p.nama_atlet_pemuda,
      Kecamatan: p.kecamatan,
      Bidang: p.bidang,
      Cabor_Kategori: p.cabor_or_kategori || '-',
      Nama_Prestasi: p.nama_prestasi,
      Kejuaraan_Event: p.kejuaraan_event,
      Tingkat: p.tingkat,
      Peringkat: p.peringkat,
      Tahun: p.tahun,
      Keterangan: p.keterangan
    }));
    exportToCSV(`Data_Prestasi_Pemuda_DISPORA_Cirebon_${new Date().toISOString().split('T')[0]}`, rows);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Database Prestasi
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Data Pemuda & Atlet Berprestasi Kota Cirebon
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daftar capaian kejuaraan, medali, dan penghargaan bidang keolahragaan, kepemudaan, inovasi teknologi, & seni budaya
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
              <span>Tambah Prestasi</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Cari Prestasi</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Atlet, nama kejuaraan, cabor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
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
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Bidang</label>
            <select
              value={filterBidang}
              onChange={(e) => setFilterBidang(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Bidang</option>
              <option value="Olahraga">Olahraga</option>
              <option value="Kepemudaan">Kepemudaan</option>
              <option value="Kewirausahaan">Kewirausahaan</option>
              <option value="Seni Budaya">Seni Budaya</option>
              <option value="Teknologi">Teknologi</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Tingkat Prestasi</label>
            <select
              value={filterTingkat}
              onChange={(e) => setFilterTingkat(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Tingkat</option>
              <option value="Kota">Tingkat Kota</option>
              <option value="Provinsi">Tingkat Provinsi</option>
              <option value="Nasional">Tingkat Nasional</option>
              <option value="Internasional">Tingkat Internasional</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Tahun</label>
            <select
              value={filterTahun}
              onChange={(e) => setFilterTahun(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Tahun</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>{yr}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            Daftar Prestasi ({filteredPrestasi.length} rekor terdaftar)
          </span>
          <span className="text-[11px] text-slate-400">
            *Diverifikasi oleh Seksi Olahraga Prestasi & Kepemudaan DISPORA
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Nama Atlet / Pemuda</th>
                <th className="py-3 px-4">Kecamatan</th>
                <th className="py-3 px-4">Bidang & Cabor</th>
                <th className="py-3 px-4">Capaian Prestasi</th>
                <th className="py-3 px-4">Event Kejuaraan</th>
                <th className="py-3 px-4 text-center">Tingkat</th>
                <th className="py-3 px-4 text-center">Tahun</th>
                {currentRole === 'admin' && <th className="py-3 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPrestasi.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    Tidak ada catatan prestasi yang cocok dengan parameter filter.
                  </td>
                </tr>
              ) : (
                filteredPrestasi.map((p) => (
                  <tr key={p.id_prestasi} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{p.nama_atlet_pemuda}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{p.id_prestasi}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-700 font-medium">
                      {p.kecamatan}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-800">{p.bidang}</span>
                      {p.cabor_or_kategori && (
                        <div className="text-[11px] text-slate-500">{p.cabor_or_kategori}</div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-amber-900 flex items-center space-x-1">
                        <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{p.nama_prestasi}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">{p.peringkat}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 max-w-[200px]">
                      {p.kejuaraan_event}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                          p.tingkat === 'Internasional'
                            ? 'bg-purple-50 text-purple-700 border-purple-200'
                            : p.tingkat === 'Nasional'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : p.tingkat === 'Provinsi'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        {p.tingkat}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-slate-700 font-mono">
                      {p.tahun}
                    </td>
                    {currentRole === 'admin' && (
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-1 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Hapus catatan prestasi ${p.nama_prestasi}?`)) {
                                deletePrestasi(p.id_prestasi);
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
                {editingPrestasi ? 'Ubah Catatan Prestasi' : 'Tambah Catatan Prestasi Baru'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Atlet / Pemuda</label>
                  <input
                    type="text"
                    placeholder="Contoh: R. Zulkifli (Pelajar Atlet)"
                    value={formData.nama_atlet_pemuda}
                    onChange={(e) => setFormData({ ...formData, nama_atlet_pemuda: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kecamatan Asal</label>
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
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Bidang Prestasi</label>
                  <select
                    value={formData.bidang}
                    onChange={(e) => setFormData({ ...formData, bidang: e.target.value as Prestasi['bidang'] })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Olahraga">Olahraga</option>
                    <option value="Kepemudaan">Kepemudaan</option>
                    <option value="Kewirausahaan">Kewirausahaan</option>
                    <option value="Seni Budaya">Seni Budaya</option>
                    <option value="Teknologi">Teknologi</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Cabor / Kategori Detail</label>
                  <input
                    type="text"
                    placeholder="Contoh: Atletik / Lari 100m, Tari Sintren"
                    value={formData.cabor_or_kategori}
                    onChange={(e) => setFormData({ ...formData, cabor_or_kategori: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Prestasi & Penghargaan</label>
                <input
                  type="text"
                  placeholder="Contoh: Medali Emas Lari 100m Putra, Juara 1 Inovasi Pemuda"
                  value={formData.nama_prestasi}
                  onChange={(e) => setFormData({ ...formData, nama_prestasi: e.target.value })}
                  required
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Event / Kejuaraan</label>
                <input
                  type="text"
                  placeholder="Contoh: POPDA Jawa Barat 2025, West Java Youth Tech Festival"
                  value={formData.kejuaraan_event}
                  onChange={(e) => setFormData({ ...formData, kejuaraan_event: e.target.value })}
                  required
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tingkat</label>
                  <select
                    value={formData.tingkat}
                    onChange={(e) => setFormData({ ...formData, tingkat: e.target.value as TingkatPrestasi })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Kota">Kota</option>
                    <option value="Provinsi">Provinsi</option>
                    <option value="Nasional">Nasional</option>
                    <option value="Internasional">Internasional</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Peringkat</label>
                  <select
                    value={formData.peringkat}
                    onChange={(e) => setFormData({ ...formData, peringkat: e.target.value as Prestasi['peringkat'] })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Juara 1">Juara 1</option>
                    <option value="Juara 2">Juara 2</option>
                    <option value="Juara 3">Juara 3</option>
                    <option value="Medali Emas">Medali Emas</option>
                    <option value="Medali Perak">Medali Perak</option>
                    <option value="Medali Perunggu">Medali Perunggu</option>
                    <option value="Finalis">Finalis / Top 5</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tahun</label>
                  <input
                    type="number"
                    value={formData.tahun}
                    onChange={(e) => setFormData({ ...formData, tahun: parseInt(e.target.value) || 2025 })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Keterangan / Catatan Rekor</label>
                <textarea
                  rows={2}
                  placeholder="Catatan prestasi, catatan waktu, atau apresiasi penghargaan"
                  value={formData.keterangan}
                  onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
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
                  <span>Simpan Prestasi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
