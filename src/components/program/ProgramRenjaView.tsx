import React, { useState } from 'react';
import {
  Target,
  Plus,
  Edit,
  Trash2,
  X,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Building2,
  Search,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProgramDispora, StatusCapaianProgram } from '../../types';

const getBidangProgram = (bidang: string) => bidang === 'Sekretariat' ? 'PPOR' : bidang;

export const ProgramRenjaView: React.FC = () => {
  const {
    programList,
    anggaranList,
    addProgram,
    updateProgram,
    deleteProgram
  } = useApp();

  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterBidang, setFilterBidang] = useState<string>('Semua');
  const [showModal, setShowModal] = useState<string | null>(null);
  const [editingProgramId, setEditingProgramId] = useState<string | null>(null);

  // Form Tambah Program
  const [formProgram, setFormProgram] = useState({
    kode_program: '',
    nama_program: '',
    tahun: 2026,
    penanggung_jawab: 'PPOR',
    sasaran: '',
    deskripsi: '',
    indikator: '',
    target: 100,
    satuan: 'Pemuda',
    realisasi: 0,
    anggaran_pagu: 150000000,
    status: 'Berjalan' as StatusCapaianProgram
  });

  // Update Capaian Modal
  const [programToUpdateCapaian, setProgramToUpdateCapaian] = useState<ProgramDispora | null>(null);
  const [formUpdateCapaian, setFormUpdateCapaian] = useState({
    realisasi: 0,
    target: 100,
    status: 'Berjalan' as StatusCapaianProgram
  });

  // Calculate Metrics
  const totalPrograms = programList.length;
  const totalSelesai = programList.filter((p) => p.status === 'Tercapai').length;
  const totalPagu = programList.reduce((sum, prg) => {
    if (prg.anggaran_pagu && prg.anggaran_pagu > 0) return sum + prg.anggaran_pagu;
    const relatedAnggaran = anggaranList.filter((a) => a.id_program === prg.id_program);
    return sum + relatedAnggaran.reduce((s, a) => s + (a.pagu || 0), 0);
  }, 0);

  const avgCapaian = totalPrograms > 0
    ? Math.round(
        programList.reduce((acc, p) => {
          const target = typeof p.target === 'number' && p.target > 0 ? p.target : 100;
          const realisasi = typeof p.realisasi === 'number' ? p.realisasi : 0;
          const pct = typeof p.capaian_persen === 'number' ? p.capaian_persen : (realisasi / target) * 100;
          return acc + pct;
        }, 0) / totalPrograms
      )
    : 0;

  const filteredPrograms = programList.filter((prg) => {
    const matchSearch =
      prg.nama_program.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      (prg.kode_program && prg.kode_program.toLowerCase().includes(searchKeyword.toLowerCase())) ||
      (prg.sasaran && prg.sasaran.toLowerCase().includes(searchKeyword.toLowerCase()));
    const matchBidang = filterBidang === 'Semua' || getBidangProgram(prg.penanggung_jawab) === filterBidang;
    return matchSearch && matchBidang;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-emerald-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                Perencanaan & Renja
              </span>
              <span className="text-xs text-slate-400">DISPORA Kota Cirebon</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Rencana Kerja & Program Strategis TA 2026
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Monitoring capaian indikator kinerja kunci, target sasaran pembangunan kepemudaan, keolahragaan, dan kesekretariatan daerah secara akuntabel.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 backdrop-blur-sm">
            <div className="px-3 py-1.5">
              <span className="text-[11px] text-slate-400 block font-medium">Total Program</span>
              <span className="text-lg font-bold text-white">{totalPrograms}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Rata-rata Capaian</span>
              <span className="text-lg font-bold text-emerald-400">{avgCapaian}%</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Program Tercapai</span>
              <span className="text-lg font-bold text-blue-400">{totalSelesai}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Total Alokasi</span>
              <span className="text-base font-bold text-teal-300">Rp {(totalPagu / 1000000000).toFixed(2)} M</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Action Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari nama program / sasaran..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterBidang}
              onChange={(e) => setFilterBidang(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
            >
              <option value="Semua">Semua Bidang</option>
              <option value="Bidang Kepemudaan">Bidang Kepemudaan</option>
              <option value="Bidang Keolahragaan">Bidang Keolahragaan</option>
              <option value="PPOR">PPOR</option>
              <option value="UPTD Sarana & Prasarana Olahraga">UPTD Sarana & Prasarana</option>
            </select>
          </div>
        </div>

        <button
          id="btn-tambah-program"
          onClick={() => { setEditingProgramId(null); setShowModal('program'); }}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
        >
          <Plus className="w-4 h-4" />
          Tambah Program Kerja
        </button>
      </div>

      {/* Program Work List */}
      <div className="space-y-4">
        {filteredPrograms.length === 0 ? (
          <div className="p-12 text-center text-slate-500 bg-white rounded-2xl border border-dashed border-slate-300">
            <Target className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-800">Tidak ada program kerja yang cocok</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Silakan sesuaikan kata kunci pencarian atau tambah program kerja baru untuk tahun anggaran 2026.
            </p>
          </div>
        ) : (
          filteredPrograms.map((prg) => {
            const targetNum = typeof prg.target === 'number' && prg.target > 0 ? prg.target : 100;
            const realisasiNum = typeof prg.realisasi === 'number' ? prg.realisasi : 0;
            const pctCapaian = typeof prg.capaian_persen === 'number'
              ? prg.capaian_persen
              : Math.round((realisasiNum / targetNum) * 100);
            const paguVal = (prg.anggaran_pagu && prg.anggaran_pagu > 0)
              ? prg.anggaran_pagu
              : anggaranList.filter((a) => a.id_program === prg.id_program).reduce((sum, a) => sum + (a.pagu || 0), 0);
            const indikatorText = prg.indikator || prg.indikator_kinerja || 'Capaian Kinerja Program';
            const targetText = prg.target_kinerja || `${targetNum} ${prg.satuan || 'Kegiatan'}`;

            return (
              <div key={prg.id_program} className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-all shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-md font-mono text-[11px] font-bold">
                        {prg.kode_program || prg.id_program}
                      </span>
                      <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[11px] font-semibold">
                        {getBidangProgram(prg.penanggung_jawab)}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          prg.status === 'Tercapai'
                            ? 'bg-emerald-100 text-emerald-800'
                            : prg.status === 'Berjalan'
                            ? 'bg-blue-100 text-blue-800'
                            : prg.status === 'Hampir tercapai'
                            ? 'bg-indigo-100 text-indigo-800'
                            : prg.status === 'Terlambat'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {prg.status}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Tahun {prg.tahun || 2026}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900">{prg.nama_program}</h4>
                    {prg.sasaran && (
                      <p className="text-xs text-slate-600 mt-1">
                        <span className="font-semibold text-slate-700">Sasaran Strategis:</span> {prg.sasaran}
                      </p>
                    )}
                    {prg.deskripsi && (
                      <p className="text-xs text-slate-500 mt-0.5">{prg.deskripsi}</p>
                    )}
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-xs text-slate-500 block font-medium">Alokasi Pagu Renja</span>
                    <span className="text-base font-bold text-slate-900">
                      Rp {(paguVal ?? 0).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {/* Progress Bar & Indikator */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-700 font-medium">Indikator Kinerja: {indikatorText}</span>
                    <span className="font-bold text-emerald-700 font-mono text-sm">{pctCapaian}% Capaian</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        pctCapaian >= 100
                          ? 'bg-emerald-600'
                          : pctCapaian >= 75
                          ? 'bg-teal-600'
                          : pctCapaian >= 40
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(0, pctCapaian))}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 mt-3 pt-2 border-t border-slate-200/60">
                    <div className="flex items-center gap-4">
                      <span><strong>Target:</strong> {targetText}</span>
                      <span><strong>Realisasi:</strong> {realisasiNum} {prg.satuan || ''}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setEditingProgramId(prg.id_program);
                          setFormProgram({
                            kode_program: prg.kode_program || '', nama_program: prg.nama_program,
                            tahun: prg.tahun, penanggung_jawab: getBidangProgram(prg.penanggung_jawab),
                            sasaran: prg.sasaran, deskripsi: prg.deskripsi,
                            indikator: prg.indikator, target: prg.target, satuan: prg.satuan,
                            realisasi: prg.realisasi, anggaran_pagu: prg.anggaran_pagu || 0,
                            status: prg.status
                          });
                          setShowModal('program');
                        }}
                        className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg font-semibold flex items-center gap-1"
                      ><Edit className="w-3.5 h-3.5" /> Edit Program</button>
                      <button
                        onClick={() => {
                          setProgramToUpdateCapaian(prg);
                          setFormUpdateCapaian({
                            realisasi: realisasiNum,
                            target: targetNum,
                            status: prg.status
                          });
                        }}
                        className="px-2.5 py-1 bg-white border border-slate-200 hover:border-emerald-400 text-emerald-700 hover:text-emerald-800 rounded-lg font-semibold flex items-center gap-1 transition-colors shadow-2xs"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        Update Capaian
                      </button>
                      <button
                        onClick={() => {
                          if (anggaranList.some((a) => a.id_program === prg.id_program)) {
                            alert('Program ini memiliki pos DPA. Hapus pos anggaran terkait terlebih dahulu.');
                            return;
                          }
                          if (window.confirm(`Hapus program kerja: "${prg.nama_program}"?`)) {
                            deleteProgram(prg.id_program);
                          }
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Hapus Program"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* MODAL: TAMBAH PROGRAM KERJA */}
      {showModal === 'program' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-600" />
                  {editingProgramId ? 'Edit Rencana Program Kerja DISPORA' : 'Tambah Rencana Program Kerja DISPORA'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Entri target dan indikator kinerja program Renja/DPA TA 2026</p>
              </div>
              <button
                onClick={() => setShowModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const payload = {
                  kode_program: formProgram.kode_program,
                  nama_program: formProgram.nama_program,
                  tahun: Number(formProgram.tahun),
                  penanggung_jawab: formProgram.penanggung_jawab,
                  sasaran: formProgram.sasaran,
                  deskripsi: formProgram.deskripsi,
                  indikator: formProgram.indikator,
                  indikator_kinerja: formProgram.indikator,
                  target: Number(formProgram.target),
                  target_kinerja: `${formProgram.target} ${formProgram.satuan}`,
                  satuan: formProgram.satuan,
                  realisasi: Number(formProgram.realisasi),
                  anggaran_pagu: Number(formProgram.anggaran_pagu),
                  status: formProgram.status,
                  capaian_persen: formProgram.target > 0 ? Math.round((formProgram.realisasi / formProgram.target) * 100) : 0
                };
                if (editingProgramId) updateProgram(editingProgramId, payload);
                else addProgram(payload);
                setEditingProgramId(null);
                setShowModal(null);
                setFormProgram({
                  kode_program: '',
                  nama_program: '',
                  tahun: 2026,
                  penanggung_jawab: 'PPOR',
                  sasaran: '',
                  deskripsi: '',
                  indikator: '',
                  target: 100,
                  satuan: 'Pemuda',
                  realisasi: 0,
                  anggaran_pagu: 150000000,
                  status: 'Berjalan'
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Kode Program *</label>
                  <input
                    type="text"
                    required
                    placeholder="PRG-05 / 2.19.01"
                    value={formProgram.kode_program}
                    onChange={(e) => setFormProgram({ ...formProgram, kode_program: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-semibold mb-1">Nama Program Kerja *</label>
                  <input
                    type="text"
                    required
                    placeholder="Pengembangan Kapasitas Daya Saing Kepemudaan"
                    value={formProgram.nama_program}
                    onChange={(e) => setFormProgram({ ...formProgram, nama_program: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Bidang Penanggung Jawab</label>
                  <select
                    value={formProgram.penanggung_jawab}
                    onChange={(e) => setFormProgram({ ...formProgram, penanggung_jawab: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="Bidang Kepemudaan">Bidang Kepemudaan</option>
                    <option value="Bidang Keolahragaan">Bidang Keolahragaan</option>
                    <option value="PPOR">PPOR</option>
                    <option value="UPTD Sarana & Prasarana Olahraga">UPTD Sarana & Prasarana</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tahun Anggaran</label>
                  <input
                    type="number"
                    value={formProgram.tahun}
                    onChange={(e) => setFormProgram({ ...formProgram, tahun: parseInt(e.target.value, 10) || 2026 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Sasaran Strategis</label>
                <input
                  type="text"
                  placeholder="Meningkatnya peran serta organisasi kepemudaan & prestasi olahraga daerah"
                  value={formProgram.sasaran}
                  onChange={(e) => setFormProgram({ ...formProgram, sasaran: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Indikator Kinerja Utama (IKU)</label>
                <input
                  type="text"
                  placeholder="Jumlah kader pemuda pelopor yang tersertifikasi"
                  value={formProgram.indikator}
                  onChange={(e) => setFormProgram({ ...formProgram, indikator: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Target</label>
                  <input
                    type="number"
                    min="1"
                    value={formProgram.target}
                    onChange={(e) => setFormProgram({ ...formProgram, target: parseInt(e.target.value, 10) || 1 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Satuan Target</label>
                  <input
                    type="text"
                    placeholder="Pemuda / Atlet / Event"
                    value={formProgram.satuan}
                    onChange={(e) => setFormProgram({ ...formProgram, satuan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Realisasi Saat Ini</label>
                  <input
                    type="number"
                    min="0"
                    value={formProgram.realisasi}
                    onChange={(e) => setFormProgram({ ...formProgram, realisasi: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Pagu Anggaran Program (Rp)</label>
                  <input
                    type="number"
                    placeholder="250000000"
                    value={formProgram.anggaran_pagu}
                    onChange={(e) => setFormProgram({ ...formProgram, anggaran_pagu: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Status Awal Program</label>
                  <select
                    value={formProgram.status}
                    onChange={(e) => setFormProgram({ ...formProgram, status: e.target.value as StatusCapaianProgram })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="Belum dimulai">Belum Dimulai</option>
                    <option value="Berjalan">Berjalan</option>
                    <option value="Hampir tercapai">Hampir Tercapai</option>
                    <option value="Tercapai">Tercapai</option>
                    <option value="Terlambat">Terlambat</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Simpan Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: UPDATE CAPAIAN KINERJA */}
      {programToUpdateCapaian && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Edit className="w-5 h-5 text-emerald-600" />
                  Update Capaian Kinerja Program
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 truncate max-w-xs">{programToUpdateCapaian.nama_program}</p>
              </div>
              <button
                onClick={() => setProgramToUpdateCapaian(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const realisasi = Number(formUpdateCapaian.realisasi);
                const target = Number(formUpdateCapaian.target);
                const pct = target > 0 ? Math.round((realisasi / target) * 100) : 0;
                updateProgram(programToUpdateCapaian.id_program, {
                  realisasi,
                  target,
                  status: formUpdateCapaian.status,
                  capaian_persen: pct
                });
                setProgramToUpdateCapaian(null);
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Target Kinerja</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formUpdateCapaian.target}
                    onChange={(e) => setFormUpdateCapaian({ ...formUpdateCapaian, target: parseInt(e.target.value, 10) || 1 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Realisasi Capaian</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formUpdateCapaian.realisasi}
                    onChange={(e) => setFormUpdateCapaian({ ...formUpdateCapaian, realisasi: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-bold text-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Status Ketercapaian</label>
                <select
                  value={formUpdateCapaian.status}
                  onChange={(e) => setFormUpdateCapaian({ ...formUpdateCapaian, status: e.target.value as StatusCapaianProgram })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="Belum dimulai">Belum Dimulai</option>
                  <option value="Berjalan">Berjalan</option>
                  <option value="Hampir tercapai">Hampir Tercapai</option>
                  <option value="Tercapai">Tercapai</option>
                  <option value="Terlambat">Terlambat</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setProgramToUpdateCapaian(null)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Perbarui Capaian
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
