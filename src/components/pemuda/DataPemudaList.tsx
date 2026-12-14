import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  X,
  Check,
  Award,
  Download,
  AlertCircle
} from 'lucide-react';
import { Pemuda, KecamatanKotaCirebon, KelompokUsia, JenisKelamin, StatusKeaktifan, BidangMinat } from '../../types';
import { DAFTAR_KECAMATAN } from '../../data/referenceData';
import { exportToCSV } from '../../utils/exportUtils';

const BIDANG_MINAT_OPTIONS: BidangMinat[] = [
  'Kewirausahaan',
  'Seni & Budaya',
  'Teknologi & Inovasi',
  'Sosial & Relawan',
  'Kepemimpinan & Organisasi',
  'Olahraga',
  'Keagamaan',
  'Lingkungan Hidup'
];

export const DataPemudaList: React.FC = () => {
  const { pemudaList, currentRole, addPemuda, updatePemuda, deletePemuda } = useApp();

  const [search, setSearch] = useState('');
  const [filterKecamatan, setFilterKecamatan] = useState<string>('Semua');
  const [filterKeaktifan, setFilterKeaktifan] = useState<string>('Semua');
  const [filterMinat, setFilterMinat] = useState<string>('Semua');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPemuda, setEditingPemuda] = useState<Pemuda | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    kode_registrasi: '',
    nama_inisial: '',
    kecamatan: 'Kejaksan' as KecamatanKotaCirebon,
    kelurahan: '',
    kelompok_usia: '19-24 Tahun' as KelompokUsia,
    jenis_kelamin: 'L' as JenisKelamin,
    status_aktif: 'Aktif' as StatusKeaktifan,
    bidang_minat: 'Kewirausahaan' as BidangMinat,
    organisasi_komunitas: '',
    status_prestasi: 'Belum' as 'Pernah Berprestasi' | 'Belum'
  });

  const openAddModal = () => {
    setEditingPemuda(null);
    setFormData({
      kode_registrasi: `PMD-CRB-${Date.now().toString().slice(-4)}`,
      nama_inisial: '',
      kecamatan: 'Kejaksan',
      kelurahan: '',
      kelompok_usia: '19-24 Tahun',
      jenis_kelamin: 'L',
      status_aktif: 'Aktif',
      bidang_minat: 'Kewirausahaan',
      organisasi_komunitas: '',
      status_prestasi: 'Belum'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (p: Pemuda) => {
    setEditingPemuda(p);
    setFormData({
      kode_registrasi: p.kode_registrasi,
      nama_inisial: p.nama_inisial,
      kecamatan: p.kecamatan,
      kelurahan: p.kelurahan,
      kelompok_usia: p.kelompok_usia,
      jenis_kelamin: p.jenis_kelamin,
      status_aktif: p.status_aktif,
      bidang_minat: p.bidang_minat,
      organisasi_komunitas: p.organisasi_komunitas,
      status_prestasi: p.status_prestasi
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama_inisial.trim() || !formData.kelurahan.trim()) {
      alert('Mohon lengkapi nama inisial dan kelurahan.');
      return;
    }

    if (editingPemuda) {
      updatePemuda(editingPemuda.id_pemuda, formData);
    } else {
      addPemuda(formData);
    }
    setIsModalOpen(false);
  };

  const filteredPemuda = pemudaList.filter((p) => {
    const matchSearch =
      p.nama_inisial.toLowerCase().includes(search.toLowerCase()) ||
      p.kode_registrasi.toLowerCase().includes(search.toLowerCase()) ||
      p.kelurahan.toLowerCase().includes(search.toLowerCase()) ||
      p.organisasi_komunitas.toLowerCase().includes(search.toLowerCase());

    const matchKecamatan = filterKecamatan === 'Semua' || p.kecamatan === filterKecamatan;
    const matchKeaktifan = filterKeaktifan === 'Semua' || p.status_aktif === filterKeaktifan;
    const matchMinat = filterMinat === 'Semua' || p.bidang_minat === filterMinat;

    return matchSearch && matchKecamatan && matchKeaktifan && matchMinat;
  });

  const handleExportCSV = () => {
    const dataExport = filteredPemuda.map((p) => ({
      ID_Pemuda: p.id_pemuda,
      Kode_Registrasi: p.kode_registrasi,
      Nama_Inisial: p.nama_inisial,
      Kecamatan: p.kecamatan,
      Kelurahan: p.kelurahan,
      Kelompok_Usia: p.kelompok_usia,
      Jenis_Kelamin: p.jenis_kelamin,
      Status_Keaktifan: p.status_aktif,
      Bidang_Minat: p.bidang_minat,
      Organisasi: p.organisasi_komunitas,
      Status_Prestasi: p.status_prestasi
    }));
    exportToCSV(`Data_Pemuda_DISPORA_Cirebon_${new Date().toISOString().split('T')[0]}`, dataExport);
  };

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              Modul Kepemudaan
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Data Terdata Pemuda Kota Cirebon
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Database profil pemuda non-sensitif untuk monitoring partisipasi, minat, dan keaktifan per wilayah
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
              <span>Tambah Data Pemuda</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Cari Pemuda</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Inisial, kelurahan, organisasi..."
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
              <option value="Semua">Semua Kecamatan (5 Wilayah)</option>
              {DAFTAR_KECAMATAN.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Status Keaktifan</label>
            <select
              value={filterKeaktifan}
              onChange={(e) => setFilterKeaktifan(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Status Keaktifan</option>
              <option value="Aktif">Aktif</option>
              <option value="Cukup Aktif">Cukup Aktif</option>
              <option value="Non-Aktif">Non-Aktif</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Bidang Minat</label>
            <select
              value={filterMinat}
              onChange={(e) => setFilterMinat(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Bidang Minat</option>
              {BIDANG_MINAT_OPTIONS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700">
            Daftar Pemuda ({filteredPemuda.length} record terfilter)
          </span>
          <span className="text-[11px] text-slate-400">
            *Data nama telah dianonimkan untuk kepatuhan privasi
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Kode & Inisial</th>
                <th className="py-3 px-4">Wilayah / Kelurahan</th>
                <th className="py-3 px-4">Usia & JK</th>
                <th className="py-3 px-4">Status Aktif</th>
                <th className="py-3 px-4">Bidang Minat</th>
                <th className="py-3 px-4">Komunitas / Organisasi</th>
                <th className="py-3 px-4 text-center">Prestasi</th>
                {currentRole === 'admin' && <th className="py-3 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPemuda.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    Tidak ada data pemuda yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredPemuda.map((p) => (
                  <tr key={p.id_pemuda} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{p.nama_inisial}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{p.kode_registrasi}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{p.kecamatan}</div>
                      <div className="text-[11px] text-slate-500">Kel. {p.kelurahan}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-700">{p.kelompok_usia}</span>
                      <span className="ml-1.5 px-1.5 py-0.2 bg-slate-100 text-slate-600 font-bold rounded text-[10px]">
                        {p.jenis_kelamin}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                          p.status_aktif === 'Aktif'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : p.status_aktif === 'Cukup Aktif'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {p.status_aktif}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800">
                      {p.bidang_minat}
                    </td>
                    <td className="py-3 px-4 text-slate-600 truncate max-w-[180px]">
                      {p.organisasi_komunitas || '-'}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {p.status_prestasi === 'Pernah Berprestasi' ? (
                        <span className="inline-flex items-center text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-semibold">
                          <Award className="w-3 h-3 mr-1" />
                          Berprestasi
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">-</span>
                      )}
                    </td>
                    {currentRole === 'admin' && (
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-1 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Ubah data"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Hapus data pemuda ${p.nama_inisial}?`)) {
                                deletePemuda(p.id_pemuda);
                              }
                            }}
                            className="p-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                            title="Hapus data"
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
                {editingPemuda ? 'Perbarui Data Pemuda' : 'Tambah Registrasi Pemuda'}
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
                  <label className="block font-semibold text-slate-700 mb-1">Kode Registrasi</label>
                  <input
                    type="text"
                    value={formData.kode_registrasi}
                    onChange={(e) => setFormData({ ...formData, kode_registrasi: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Inisial / Pseudonim</label>
                  <input
                    type="text"
                    placeholder="Contoh: AR (Pemuda Kejaksan)"
                    value={formData.nama_inisial}
                    onChange={(e) => setFormData({ ...formData, nama_inisial: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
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
                  <label className="block font-semibold text-slate-700 mb-1">Kelurahan</label>
                  <input
                    type="text"
                    placeholder="Contoh: Kebonbaru, Sunyaragi"
                    value={formData.kelurahan}
                    onChange={(e) => setFormData({ ...formData, kelurahan: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kelompok Usia</label>
                  <select
                    value={formData.kelompok_usia}
                    onChange={(e) => setFormData({ ...formData, kelompok_usia: e.target.value as KelompokUsia })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="16-18 Tahun">16-18 Tahun (Pelajar)</option>
                    <option value="19-24 Tahun">19-24 Tahun (Mahasiswa/Pemuda)</option>
                    <option value="25-30 Tahun">25-30 Tahun (Dewasa Muda)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={formData.jenis_kelamin}
                    onChange={(e) => setFormData({ ...formData, jenis_kelamin: e.target.value as JenisKelamin })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="L">Laki-Laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status Keaktifan</label>
                  <select
                    value={formData.status_aktif}
                    onChange={(e) => setFormData({ ...formData, status_aktif: e.target.value as StatusKeaktifan })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Cukup Aktif">Cukup Aktif</option>
                    <option value="Non-Aktif">Non-Aktif</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Bidang Minat Utama</label>
                  <select
                    value={formData.bidang_minat}
                    onChange={(e) => setFormData({ ...formData, bidang_minat: e.target.value as BidangMinat })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {BIDANG_MINAT_OPTIONS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Organisasi / Komunitas / Klub</label>
                <input
                  type="text"
                  placeholder="Contoh: Karang Taruna RW 04, Klub Atletik Cirebon"
                  value={formData.organisasi_komunitas}
                  onChange={(e) => setFormData({ ...formData, organisasi_komunitas: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status Prestasi</label>
                <select
                  value={formData.status_prestasi}
                  onChange={(e) => setFormData({ ...formData, status_prestasi: e.target.value as 'Pernah Berprestasi' | 'Belum' })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="Belum">Belum Memiliki Catatan Prestasi Resmi</option>
                  <option value="Pernah Berprestasi">Pernah Berprestasi (Juara Kota/Prov/Nas)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors font-semibold flex items-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Data</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
