import React, { useState } from 'react';
import {
  Wallet,
  FileText,
  DollarSign,
  Plus,
  Search,
  CheckCircle2,
  TrendingUp,
  X,
  Calendar,
  Layers,
  ArrowUpRight,
  Edit,
  Trash2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AnggaranKeuangan } from '../../types';

export const KeuanganDpaView: React.FC = () => {
  const {
    anggaranList,
    realisasiKeuanganList,
    programList,
    addAnggaran,
    updateAnggaran,
    deleteAnggaran,
    addRealisasiKeuangan,
    updateRealisasiKeuangan,
    deleteRealisasiKeuangan
  } = useApp();

  const [searchKeyword, setSearchKeyword] = useState('');
  const [subSection, setSubSection] = useState<'dpa' | 'sp2d'>('dpa');
  const [showModal, setShowModal] = useState<string | null>(null);
  const [editingRealisasiId, setEditingRealisasiId] = useState<string | null>(null);
  const [editingAnggaranId, setEditingAnggaranId] = useState<string | null>(null);
  const [formAnggaran, setFormAnggaran] = useState({
    kode_rekening: '', tahun: new Date().getFullYear(), id_program: '',
    kegiatan: '', sumber_dana: 'APBD Kota Cirebon' as AnggaranKeuangan['sumber_dana'],
    pagu: 0, keterangan: ''
  });

  // Form State Realisasi SP2D
  const [formRealisasi, setFormRealisasi] = useState({
    id_anggaran: anggaranList[0]?.id_anggaran || '',
    kegiatan: anggaranList[0]?.kegiatan || '',
    nomor_sp2d: '',
    tanggal: new Date().toISOString().split('T')[0],
    uraian: '',
    nilai_realisasi: 0,
    penerima: ''
  });

  // Calculate Metrics
  const totalAnggaran = anggaranList.reduce((acc, curr) => acc + (curr.pagu || 0), 0);
  const totalRealisasi = anggaranList.reduce((acc, curr) => acc + (curr.realisasi || 0), 0);
  const sisaPagu = totalAnggaran - totalRealisasi;
  const persentaseSerapan = totalAnggaran > 0 ? ((totalRealisasi / totalAnggaran) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-teal-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 border border-teal-400/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5" />
                Tata Kelola Keuangan
              </span>
              <span className="text-xs text-slate-400">DISPORA Kota Cirebon</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Pengelolaan Anggaran DPA & Realisasi SP2D
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Struktur alokasi Dokumen Pelaksanaan Anggaran (DPA) TA 2026, monitoring penyerapan per kode rekening sub-kegiatan, serta register pencairan SP2D belanja daerah.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 backdrop-blur-sm">
            <div className="px-3 py-1.5">
              <span className="text-[11px] text-slate-400 block font-medium">Total Pagu DPA</span>
              <span className="text-base font-bold text-white">Rp {(totalAnggaran / 1000000000).toFixed(2)} M</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Total Realisasi</span>
              <span className="text-base font-bold text-emerald-400">Rp {(totalRealisasi / 1000000000).toFixed(2)} M</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Serapan DPA</span>
              <span className="text-lg font-bold text-teal-300">{persentaseSerapan}%</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Sisa Pagu</span>
              <span className="text-base font-bold text-slate-300">Rp {(sisaPagu / 1000000000).toFixed(2)} M</span>
            </div>
          </div>
        </div>

        {/* Sub Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-keuangan-dpa"
            onClick={() => { setSubSection('dpa'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'dpa'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Wallet className="w-4 h-4" />
            1. Rincian Pagu & Alokasi DPA ({anggaranList.length})
          </button>

          <button
            id="tab-keuangan-sp2d"
            onClick={() => { setSubSection('sp2d'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'sp2d'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <FileText className="w-4 h-4" />
            2. Buku Pembantu Kas / SP2D ({realisasiKeuanganList.length})
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            Total Pagu Anggaran (DPA)
          </span>
          <span className="text-xl font-bold text-slate-900 mt-1 block">
            Rp {(totalAnggaran || 0).toLocaleString('id-ID')}
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">Tahun Anggaran 2026 DISPORA Kota Cirebon</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            Total Realisasi Belanja
          </span>
          <span className="text-xl font-bold text-emerald-600 mt-1 block">
            Rp {(totalRealisasi || 0).toLocaleString('id-ID')}
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">Pencairan SP2D yang telah terealisasi</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            Persentase Serapan Keuangan
          </span>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-2xl font-bold text-teal-600">{persentaseSerapan}%</span>
            <div className="flex-1 bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-teal-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Number(persentaseSerapan))}%` }}
              />
            </div>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Sisa Pagu Belum Terserap: Rp {(sisaPagu || 0).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Controls & Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={
              subSection === 'dpa'
                ? 'Cari kode rekening / nama sub-kegiatan...'
                : 'Cari nomor SP2D / uraian belanja / penerima...'
            }
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500"
          />
        </div>

        {subSection === 'dpa' && <button type="button" onClick={() => {
          setEditingAnggaranId(null);
          setFormAnggaran({ kode_rekening: '', tahun: new Date().getFullYear(), id_program: '', kegiatan: '',
            sumber_dana: 'APBD Kota Cirebon', pagu: 0, keterangan: '' });
          setShowModal('anggaran');
        }} className="px-3.5 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5" /> Tambah Pos DPA
        </button>}
        {subSection === 'sp2d' && <button
          id="btn-tambah-realisasi"
          onClick={() => { setEditingRealisasiId(null); setShowModal('realisasi'); }}
          className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Entri Pencairan SP2D Baru
        </button>}
      </div>

      {/* 1. TABLE ANGGARAN KEGIATAN DPA */}
      {subSection === 'dpa' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-800">Rincian Alokasi Belanja & Sub-Kegiatan DPA</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{anggaranList.length} Pos Rekening Belanja</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Kode Rekening</th>
                  <th className="px-4 py-3">Sub-Kegiatan Belanja</th>
                  <th className="px-4 py-3">Sumber Dana</th>
                  <th className="px-4 py-3">Pagu Anggaran (Rp)</th>
                  <th className="px-4 py-3">Realisasi Belanja (Rp)</th>
                  <th className="px-4 py-3">Persentase Serapan</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {anggaranList
                  .filter(
                    (ang) =>
                      (ang.kode_rekening || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      (ang.kegiatan || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      (ang.sumber_dana || '').toLowerCase().includes(searchKeyword.toLowerCase())
                  )
                  .map((ang) => {
                    const serap = ang.pagu > 0 ? ((ang.realisasi / ang.pagu) * 100).toFixed(1) : '0';
                    return (
                      <tr key={ang.id_anggaran} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-mono font-semibold text-slate-900">{ang.kode_rekening}</td>
                        <td className="px-4 py-3 font-semibold text-slate-800 max-w-sm">{ang.kegiatan}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-semibold border border-slate-200">
                            {ang.sumber_dana}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-bold text-slate-900">Rp {(ang.pagu ?? 0).toLocaleString('id-ID')}</td>
                        <td className="px-4 py-3 font-bold text-emerald-700">Rp {(ang.realisasi ?? 0).toLocaleString('id-ID')}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-teal-700 text-xs">{serap}%</span>
                            <div className="w-16 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                              <div
                                className="bg-teal-600 h-1.5 rounded-full"
                                style={{ width: `${Math.min(100, Number(serap))}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <button type="button" title="Edit pos DPA" onClick={() => {
                            setEditingAnggaranId(ang.id_anggaran);
                            setFormAnggaran({ kode_rekening: ang.kode_rekening || '', tahun: ang.tahun,
                              id_program: ang.id_program, kegiatan: ang.kegiatan, sumber_dana: ang.sumber_dana,
                              pagu: ang.pagu, keterangan: ang.keterangan || '' });
                            setShowModal('anggaran');
                          }} className="rounded p-1.5 text-blue-700 hover:bg-blue-50"><Edit className="h-4 w-4" /></button>
                          <button type="button" title="Hapus pos DPA" onClick={() => {
                            if (realisasiKeuanganList.some((item) => item.id_anggaran === ang.id_anggaran)) {
                              alert('Pos DPA ini memiliki realisasi SP2D. Hapus transaksi terkait terlebih dahulu.'); return;
                            }
                            if (window.confirm(`Hapus pos DPA ${ang.kegiatan}?`)) deleteAnggaran(ang.id_anggaran);
                          }} className="rounded p-1.5 text-rose-700 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. RIWAYAT SP2D */}
      {subSection === 'sp2d' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              Buku Pembantu Kas / Riwayat SP2D Pencairan Belanja
            </h3>
            <span className="text-xs text-slate-500 font-medium">{realisasiKeuanganList.length} Transaksi SP2D</span>
          </div>
          <div className="divide-y divide-slate-200">
            {realisasiKeuanganList
              .filter(
                (rls) =>
                  (rls.nomor_sp2d || rls.dokumen || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                  rls.kegiatan.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                  rls.keterangan.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                  (rls.penerima || '').toLowerCase().includes(searchKeyword.toLowerCase())
              )
              .map((rls) => (
                <div key={rls.id_realisasi} className="p-4 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-slate-900">{rls.nomor_sp2d || rls.dokumen || rls.id_realisasi}</span>
                      <span className="text-[11px] text-slate-500">📅 {rls.tanggal}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-800 mt-1">{rls.kegiatan}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{rls.keterangan}</div>
                    {rls.penerima && <div className="text-[11px] text-slate-500">Penerima Manfaat / Rekanan: {rls.penerima}</div>}
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-emerald-700 block">
                      Rp {(rls.nilai_realisasi ?? 0).toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-800 font-semibold rounded">
                      Cair / Terverifikasi SPJ
                    </span>
                    <div className="mt-2 flex justify-end gap-2">
                      <button type="button" title="Edit SP2D" onClick={() => {
                        setEditingRealisasiId(rls.id_realisasi);
                        setFormRealisasi({ id_anggaran: rls.id_anggaran, kegiatan: rls.kegiatan,
                          nomor_sp2d: rls.nomor_sp2d || rls.dokumen || '', tanggal: rls.tanggal,
                          uraian: rls.keterangan, nilai_realisasi: rls.nilai_realisasi, penerima: rls.penerima || '' });
                        setShowModal('realisasi');
                      }} className="rounded p-1.5 text-blue-700 hover:bg-blue-50"><Edit className="h-4 w-4" /></button>
                      <button type="button" title="Hapus SP2D" onClick={() => {
                        if (window.confirm(`Hapus realisasi ${rls.nomor_sp2d || rls.id_realisasi}?`)) deleteRealisasiKeuangan(rls.id_realisasi);
                      }} className="rounded p-1.5 text-rose-700 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {showModal === 'anggaran' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between"><h3 className="font-bold text-slate-900">{editingAnggaranId ? 'Edit Pos DPA' : 'Tambah Pos DPA'}</h3>
              <button type="button" onClick={() => setShowModal(null)}><X className="h-5 w-5" /></button></div>
            <form className="mt-4 space-y-3 text-xs" onSubmit={(event) => {
              event.preventDefault();
              const program = programList.find((item) => item.id_program === formAnggaran.id_program);
              if (!program) { alert('Pilih program yang valid.'); return; }
              const existing = editingAnggaranId ? anggaranList.find((item) => item.id_anggaran === editingAnggaranId) : null;
              if (formAnggaran.pagu < (existing?.realisasi || 0)) { alert('Pagu tidak boleh lebih kecil dari realisasi yang sudah dicatat.'); return; }
              const payload = { ...formAnggaran, nama_program: program.nama_program, realisasi: existing?.realisasi || 0 };
              if (editingAnggaranId) updateAnggaran(editingAnggaranId, payload);
              else addAnggaran(payload);
              setShowModal(null); setEditingAnggaranId(null);
            }}>
              <label className="block font-semibold">Program Terkait *
                <select required value={formAnggaran.id_program} onChange={(event) => setFormAnggaran({ ...formAnggaran, id_program: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2">
                  <option value="">Pilih Program</option>{programList.map((item) => <option key={item.id_program} value={item.id_program}>{item.nama_program}</option>)}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block font-semibold">Kode Rekening *<input required value={formAnggaran.kode_rekening} onChange={(event) => setFormAnggaran({ ...formAnggaran, kode_rekening: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" /></label>
                <label className="block font-semibold">Tahun *<input required type="number" min="2000" max="2100" value={formAnggaran.tahun} onChange={(event) => setFormAnggaran({ ...formAnggaran, tahun: Number(event.target.value) })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" /></label>
              </div>
              <label className="block font-semibold">Sub-Kegiatan *<input required value={formAnggaran.kegiatan} onChange={(event) => setFormAnggaran({ ...formAnggaran, kegiatan: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block font-semibold">Sumber Dana *<select value={formAnggaran.sumber_dana} onChange={(event) => setFormAnggaran({ ...formAnggaran, sumber_dana: event.target.value as AnggaranKeuangan['sumber_dana'] })} className="mt-1 w-full rounded-lg border border-slate-300 p-2">
                  {['APBD Kota Cirebon', 'Bantuan Keuangan Provinsi', 'DAK', 'Lainnya'].map((value) => <option key={value}>{value}</option>)}
                </select></label>
                <label className="block font-semibold">Pagu (Rp) *<input required type="number" min="1" value={formAnggaran.pagu} onChange={(event) => setFormAnggaran({ ...formAnggaran, pagu: Number(event.target.value) })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" /></label>
              </div>
              <label className="block font-semibold">Keterangan<textarea value={formAnggaran.keterangan} onChange={(event) => setFormAnggaran({ ...formAnggaran, keterangan: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" /></label>
              <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setShowModal(null)} className="rounded-lg border px-4 py-2">Batal</button>
                <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">Simpan DPA</button></div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ENTRI REALISASI SP2D */}
      {showModal === 'realisasi' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-teal-600" />
                  {editingRealisasiId ? 'Edit Pencairan SP2D Belanja DPA' : 'Entri Pencairan SP2D Belanja DPA'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Catat realisasi pembayaran dan pengeluaran kas daerah</p>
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
                const anggaran = anggaranList.find((item) => item.id_anggaran === formRealisasi.id_anggaran);
                const sebelumnya = editingRealisasiId ? realisasiKeuanganList.find((item) => item.id_realisasi === editingRealisasiId) : null;
                if (!anggaran) { alert('Pilih pos anggaran yang valid.'); return; }
                const saldo = anggaran.pagu - anggaran.realisasi + (sebelumnya?.id_anggaran === anggaran.id_anggaran ? sebelumnya.nilai_realisasi : 0);
                if (formRealisasi.nilai_realisasi > saldo) { alert('Nilai SP2D melebihi sisa pagu anggaran.'); return; }
                const payload = {
                  id_anggaran: formRealisasi.id_anggaran,
                  kegiatan: formRealisasi.kegiatan,
                  nomor_sp2d: formRealisasi.nomor_sp2d,
                  tanggal: formRealisasi.tanggal,
                  keterangan: formRealisasi.uraian,
                  nilai_realisasi: Number(formRealisasi.nilai_realisasi),
                  penerima: formRealisasi.penerima,
                  nama_program: anggaran.nama_program
                };
                if (editingRealisasiId) updateRealisasiKeuangan(editingRealisasiId, payload);
                else addRealisasiKeuangan(payload);
                setShowModal(null);
                setEditingRealisasiId(null);
                setFormRealisasi({
                  id_anggaran: anggaranList[0]?.id_anggaran || '',
                  kegiatan: anggaranList[0]?.kegiatan || '',
                  nomor_sp2d: '',
                  tanggal: new Date().toISOString().split('T')[0],
                  uraian: '',
                  nilai_realisasi: 0,
                  penerima: ''
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Sub-Kegiatan DPA Terkait *</label>
                <select
                  required
                  value={formRealisasi.id_anggaran}
                  onChange={(e) => {
                    const sel = anggaranList.find((a) => a.id_anggaran === e.target.value);
                    setFormRealisasi({
                      ...formRealisasi,
                      id_anggaran: e.target.value,
                      kegiatan: sel ? sel.kegiatan : ''
                    });
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                >
                  <option value="">-- Pilih Pos Rekening Belanja --</option>
                  {anggaranList.map((a) => (
                    <option key={a.id_anggaran} value={a.id_anggaran}>
                      [{a.kode_rekening}] {a.kegiatan} (Pagu: Rp {(a.pagu || 0).toLocaleString('id-ID')})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nomor SP2D *</label>
                  <input
                    type="text"
                    required
                    placeholder="900/0124/SP2D-LS/2026"
                    value={formRealisasi.nomor_sp2d}
                    onChange={(e) => setFormRealisasi({ ...formRealisasi, nomor_sp2d: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Pencairan *</label>
                  <input
                    type="date"
                    required
                    value={formRealisasi.tanggal}
                    onChange={(e) => setFormRealisasi({ ...formRealisasi, tanggal: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nilai Realisasi Belanja (Rp) *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    placeholder="25000000"
                    value={formRealisasi.nilai_realisasi}
                    onChange={(e) => setFormRealisasi({ ...formRealisasi, nilai_realisasi: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500 font-bold text-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Penerima Dana / Pihak Ketiga</label>
                  <input
                    type="text"
                    placeholder="CV. Mitra Mandiri / Bendahara Pengeluaran"
                    value={formRealisasi.penerima}
                    onChange={(e) => setFormRealisasi({ ...formRealisasi, penerima: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Uraian Keperluan Belanja *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Pembayaran belanja modal sarana olahraga / pengadaan konsumsi rapat koordinasi..."
                  value={formRealisasi.uraian}
                  onChange={(e) => setFormRealisasi({ ...formRealisasi, uraian: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                />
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
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  {editingRealisasiId ? 'Simpan Perubahan SP2D' : 'Simpan Realisasi SP2D'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
