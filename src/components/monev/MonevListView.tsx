import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ClipboardCheck,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  X,
  Check,
  Download,
  MapPin,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Monev, KecamatanKotaCirebon, BidangMinat } from '../../types';
import { DAFTAR_KECAMATAN } from '../../data/referenceData';
import { exportToCSV } from '../../utils/exportUtils';
import { hitungPersentaseKeaktifan, klasifikasiNilai } from '../../utils/calculations';

export const MonevListView: React.FC = () => {
  const {
    monevList,
    activePeriode,
    setActivePeriode,
    availablePeriodes,
    currentRole,
    addMonev,
    updateMonev,
    deleteMonev,
    thresholds
  } = useApp();

  const [filterKecamatan, setFilterKecamatan] = useState<string>('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMonev, setEditingMonev] = useState<Monev | null>(null);

  const [formData, setFormData] = useState({
    periode: '2025-S1',
    tahun: 2025,
    semester: 'Semester 1' as 'Semester 1' | 'Semester 2',
    kecamatan: 'Kejaksan' as KecamatanKotaCirebon,
    jumlah_pemuda_terdata: 10000,
    jumlah_pemuda_aktif: 4500,
    bidang_minat_dominan: 'Kewirausahaan' as BidangMinat,
    jumlah_pemuda_berprestasi: 15,
    temuan_lapangan: '',
    rekomendasi: '',
    petugas_monev: 'Tim Monev DISPORA'
  });

  const openAddModal = () => {
    setEditingMonev(null);
    setFormData({
      periode: activePeriode,
      tahun: 2025,
      semester: 'Semester 1',
      kecamatan: 'Kejaksan',
      jumlah_pemuda_terdata: 10000,
      jumlah_pemuda_aktif: 4500,
      bidang_minat_dominan: 'Kewirausahaan',
      jumlah_pemuda_berprestasi: 15,
      temuan_lapangan: '',
      rekomendasi: '',
      petugas_monev: 'Tim Monev DISPORA'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (m: Monev) => {
    setEditingMonev(m);
    setFormData({
      periode: m.periode,
      tahun: m.tahun,
      semester: m.semester,
      kecamatan: m.kecamatan,
      jumlah_pemuda_terdata: m.jumlah_pemuda_terdata,
      jumlah_pemuda_aktif: m.jumlah_pemuda_aktif,
      bidang_minat_dominan: m.bidang_minat_dominan,
      jumlah_pemuda_berprestasi: m.jumlah_pemuda_berprestasi,
      temuan_lapangan: m.temuan_lapangan,
      rekomendasi: m.rekomendasi,
      petugas_monev: m.petugas_monev
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pct = hitungPersentaseKeaktifan(formData.jumlah_pemuda_aktif, formData.jumlah_pemuda_terdata);

    if (editingMonev) {
      updateMonev(editingMonev.id_monev, {
        ...formData,
        tingkat_keaktifan_pct: pct
      });
    } else {
      addMonev(formData);
    }
    setIsModalOpen(false);
  };

  const filteredData = monevList.filter((m) => {
    const matchPeriode = m.periode === activePeriode;
    const matchKecamatan = filterKecamatan === 'Semua' || m.kecamatan === filterKecamatan;
    return matchPeriode && matchKecamatan;
  });

  const handleExportCSV = () => {
    const rows = filteredData.map((m) => ({
      ID_Monev: m.id_monev,
      Periode: m.periode,
      Kecamatan: m.kecamatan,
      Pemuda_Terdata: m.jumlah_pemuda_terdata,
      Pemuda_Aktif: m.jumlah_pemuda_aktif,
      Persentase_Keaktifan: `${m.tingkat_keaktifan_pct}%`,
      Minat_Dominan: m.bidang_minat_dominan,
      Pemuda_Berprestasi: m.jumlah_pemuda_berprestasi,
      Temuan_Lapangan: m.temuan_lapangan,
      Rekomendasi: m.rekomendasi,
      Petugas_Monev: m.petugas_monev
    }));
    exportToCSV(`Data_Monev_DISPORA_${activePeriode}`, rows);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
              Modul Monev Lapangan
            </span>
            <span className="text-xs text-slate-400">Periode: {activePeriode}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Data Monitoring dan Evaluasi (Monev) Kepemudaan
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Hasil evaluasi lapangan berkala tingkat kecamatan untuk mengukur rasio keaktifan, kendala, dan rekomendasi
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
              <span>Input Data Monev</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Pilih Periode Monev</label>
            <select
              value={activePeriode}
              onChange={(e) => setActivePeriode(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {availablePeriodes.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Filter Kecamatan</label>
            <select
              value={filterKecamatan}
              onChange={(e) => setFilterKecamatan(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="Semua">Semua Kecamatan ({DAFTAR_KECAMATAN.length} Wilayah)</option>
              {DAFTAR_KECAMATAN.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            Rekap Monev Periode {activePeriode}
          </span>
          <span className="text-[11px] text-slate-400">
            *Diverifikasi oleh Seksi Evaluasi & Pelaporan DISPORA
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Kecamatan</th>
                <th className="py-3 px-4 text-right">Terdata</th>
                <th className="py-3 px-4 text-right">Aktif</th>
                <th className="py-3 px-4 text-right">Tingkat Keaktifan</th>
                <th className="py-3 px-4 text-center">Klasifikasi</th>
                <th className="py-3 px-4">Minat Dominan</th>
                <th className="py-3 px-4 text-right">Prestasi</th>
                <th className="py-3 px-4">Temuan Lapangan & Rekomendasi</th>
                {currentRole === 'admin' && <th className="py-3 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400">
                    Belum ada data monev untuk periode {activePeriode}.
                  </td>
                </tr>
              ) : (
                filteredData.map((m) => {
                  const klasifikasi = klasifikasiNilai(
                    m.tingkat_keaktifan_pct,
                    thresholds.keaktifanTinggi,
                    thresholds.keaktifanSedang
                  );
                  return (
                    <tr key={m.id_monev} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900 flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{m.kecamatan}</span>
                      </td>
                      <td className="py-3 px-4 text-right text-slate-600 font-mono">
                        {(m.jumlah_pemuda_terdata ?? 0).toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-slate-900 font-mono">
                        {(m.jumlah_pemuda_aktif ?? 0).toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-emerald-700">
                        {m.tingkat_keaktifan_pct}%
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${klasifikasi.badgeClass}`}
                        >
                          {klasifikasi.kategori}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {m.bidang_minat_dominan}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-amber-700 font-mono">
                        {m.jumlah_pemuda_berprestasi}
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <div className="text-[11px] text-slate-700 line-clamp-2">
                          <strong>Temuan:</strong> {m.temuan_lapangan}
                        </div>
                        <div className="text-[10px] text-emerald-700 line-clamp-1 mt-0.5">
                          <strong>Rekomendasi:</strong> {m.rekomendasi}
                        </div>
                      </td>
                      {currentRole === 'admin' && (
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end space-x-1.5">
                            <button
                              onClick={() => openEditModal(m)}
                              className="p-1 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Hapus catatan monev ${m.kecamatan} (${m.periode})?`)) {
                                  deleteMonev(m.id_monev);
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
                  );
                })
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
                {editingMonev ? 'Ubah Lembar Monev' : 'Input Catatan Monev Baru'}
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
                  <label className="block font-semibold text-slate-700 mb-1">Periode (Tahun-Semester)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 2025-S1"
                    value={formData.periode}
                    onChange={(e) => setFormData({ ...formData, periode: e.target.value })}
                    required
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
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
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pemuda Terdata</label>
                  <input
                    type="number"
                    value={formData.jumlah_pemuda_terdata}
                    onChange={(e) => setFormData({ ...formData, jumlah_pemuda_terdata: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pemuda Aktif</label>
                  <input
                    type="number"
                    value={formData.jumlah_pemuda_aktif}
                    onChange={(e) => setFormData({ ...formData, jumlah_pemuda_aktif: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Berprestasi</label>
                  <input
                    type="number"
                    value={formData.jumlah_pemuda_berprestasi}
                    onChange={(e) => setFormData({ ...formData, jumlah_pemuda_berprestasi: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bidang Minat Terbanyak</label>
                <select
                  value={formData.bidang_minat_dominan}
                  onChange={(e) => setFormData({ ...formData, bidang_minat_dominan: e.target.value as BidangMinat })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="Kewirausahaan">Kewirausahaan</option>
                  <option value="Seni & Budaya">Seni & Budaya</option>
                  <option value="Teknologi & Inovasi">Teknologi & Inovasi</option>
                  <option value="Sosial & Relawan">Sosial & Relawan</option>
                  <option value="Kepemimpinan & Organisasi">Kepemimpinan & Organisasi</option>
                  <option value="Olahraga">Olahraga</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Temuan Lapangan & Kendala</label>
                <textarea
                  rows={2}
                  placeholder="Catatan kondisi riil lapangan pemuda"
                  value={formData.temuan_lapangan}
                  onChange={(e) => setFormData({ ...formData, temuan_lapangan: e.target.value })}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Rekomendasi Tindak Lanjut</label>
                <textarea
                  rows={2}
                  placeholder="Usulan intervensi program DISPORA"
                  value={formData.rekomendasi}
                  onChange={(e) => setFormData({ ...formData, rekomendasi: e.target.value })}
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
                  <span>Simpan Monev</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
