import React, { useState } from 'react';
import {
  Package,
  ArrowRightLeft,
  Wrench,
  CheckCircle2,
  Search,
  Plus,
  Trash2,
  X,
  FileSpreadsheet,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BarangBMD } from '../../types';
import { RecordCrudPanel } from '../common/RecordCrudPanel';

export const AsetBmdView: React.FC = () => {
  const {
    bmdList,
    mutasiBMDList,
    pemeliharaanBMDList,
    inventarisasiBMDList,
    addBMD,
    updateBMD, deleteBMD,
    addMutasiBMD, updateMutasiBMD, deleteMutasiBMD,
    addPemeliharaanBMD, updatePemeliharaanBMD, deletePemeliharaanBMD,
    addInventarisasiBMD, updateInventarisasiBMD, deleteInventarisasiBMD
  } = useApp();

  const [subSection, setSubSection] = useState<'master' | 'mutasi' | 'pemeliharaan' | 'inventaris'>('master');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showModal, setShowModal] = useState<string | null>(null);

  // Form State for BMD
  const [formBMD, setFormBMD] = useState({
    kode_barang: '',
    nup: '',
    nama_barang: '',
    kategori: 'Peralatan & Mesin' as BarangBMD['kategori'],
    merk_type: '',
    tahun_perolehan: new Date().getFullYear(),
    kondisi: 'Baik' as BarangBMD['kondisi'],
    lokasi: 'Kantor DISPORA Kota Cirebon',
    penanggung_jawab: 'Pengurus Barang',
    nilai_perolehan: 0,
    keterangan: ''
  });

  // Calculate Metrics
  const totalNilaiBMD = bmdList.reduce((acc, curr) => acc + (curr.nilai_perolehan || 0), 0);
  const totalBaik = bmdList.filter((b) => b.kondisi === 'Baik').length;
  const totalRusak = bmdList.filter((b) => b.kondisi === 'Rusak Ringan' || b.kondisi === 'Rusak Berat').length;

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-amber-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5" />
                Pengelolaan Aset Daerah
              </span>
              <span className="text-xs text-slate-400">DISPORA Kota Cirebon</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Aset & Barang Milik Daerah (BMD)
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Pencatatan Kartu Inventaris Barang (KIB), riwayat mutasi aset, pemeliharaan sarana & prasarana, serta sensus verifikasi kondisi fisik barang milik pemerintah kota.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 backdrop-blur-sm">
            <div className="px-3 py-1.5">
              <span className="text-[11px] text-slate-400 block font-medium">Total Nilai Buku</span>
              <span className="text-base font-bold text-amber-400">Rp {(totalNilaiBMD / 1000000000).toFixed(2)} M</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Total Unit BMD</span>
              <span className="text-lg font-bold text-white">{bmdList.length}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Kondisi Baik</span>
              <span className="text-lg font-bold text-emerald-400">{totalBaik}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Perlu Perbaikan</span>
              <span className="text-lg font-bold text-rose-400">{totalRusak}</span>
            </div>
          </div>
        </div>

        {/* Sub Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-bmd-master"
            onClick={() => { setSubSection('master'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'master'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Package className="w-4 h-4" />
            1. Inventaris Master BMD ({bmdList.length})
          </button>

          <button
            id="tab-bmd-mutasi"
            onClick={() => { setSubSection('mutasi'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'mutasi'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" />
            2. Mutasi & Perpindahan ({mutasiBMDList.length})
          </button>

          <button
            id="tab-bmd-pemeliharaan"
            onClick={() => { setSubSection('pemeliharaan'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'pemeliharaan'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Wrench className="w-4 h-4" />
            3. Pemeliharaan & Servis ({pemeliharaanBMDList.length})
          </button>

          <button
            id="tab-bmd-inventaris"
            onClick={() => { setSubSection('inventaris'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'inventaris'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            4. Sensus & Verifikasi Fisik ({inventarisasiBMDList.length})
          </button>
        </div>
      </div>

      {/* Controls & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={
              subSection === 'master'
                ? 'Cari nama barang / kode aset / lokasi...'
                : 'Cari riwayat transaksi BMD...'
            }
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
          />
        </div>

        {subSection === 'master' && (
          <button
            id="btn-tambah-bmd"
            onClick={() => setShowModal('bmd')}
            className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Registrasi Aset BMD
          </button>
        )}
      </div>

      {subSection === 'master' && <RecordCrudPanel title="Master BMD" records={bmdList} idKey="id_bmd" labelKey="nama_barang"
        defaults={{ kode_barang: '', nup: '', nama_barang: '', kategori: 'Peralatan & Mesin', merk_tipe: '', tahun_perolehan: new Date().getFullYear(), nilai_perolehan: 0, lokasi: '', penanggung_jawab: '', kondisi: 'Baik', status: 'Digunakan', keterangan: '' }}
        fields={[
          { key: 'kode_barang', label: 'Kode Barang', required: true }, { key: 'nup', label: 'NUP' }, { key: 'nama_barang', label: 'Nama Barang', required: true },
          { key: 'kategori', label: 'Kategori', options: ['Tanah','Peralatan & Mesin','Gedung & Bangunan','Jalan, Irigasi & Jaringan','Aset Tetap Lainnya','Kendaraan Dinas','Elektronik & TI','Sarana Olahraga'].map(value => ({ value, label: value })) },
          { key: 'merk_tipe', label: 'Merk/Tipe' }, { key: 'tahun_perolehan', label: 'Tahun', type: 'number', required: true },
          { key: 'nilai_perolehan', label: 'Nilai', type: 'number', required: true }, { key: 'lokasi', label: 'Lokasi', required: true },
          { key: 'penanggung_jawab', label: 'Penanggung Jawab', required: true },
          { key: 'kondisi', label: 'Kondisi', options: ['Baik','Cukup','Rusak Ringan','Rusak Berat'].map(value => ({ value, label: value })) },
          { key: 'status', label: 'Status', options: ['Digunakan','Tersimpan','Dipindahkan','Tidak digunakan'].map(value => ({ value, label: value })) },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => addBMD(draft as unknown as Parameters<typeof addBMD>[0])} onUpdate={(id,draft) => updateBMD(id, draft as Partial<BarangBMD>)} onDelete={deleteBMD} />}
      {subSection === 'mutasi' && <RecordCrudPanel title="Mutasi BMD" records={mutasiBMDList} idKey="id_mutasi" labelKey="nama_barang"
        defaults={{ id_bmd: bmdList[0]?.id_bmd || '', jenis_mutasi: 'Pemindahan', lokasi_baru: '', pj_baru: '', tanggal: new Date().toISOString().slice(0,10), keterangan: '' }}
        fields={[
          { key: 'id_bmd', label: 'Aset', required: true, options: bmdList.map(b => ({ value: b.id_bmd, label: b.nama_barang })) },
          { key: 'jenis_mutasi', label: 'Jenis', options: ['Pemindahan','Perubahan penanggung jawab','Penerimaan','Penghapusan'].map(value => ({ value, label: value })) },
          { key: 'lokasi_baru', label: 'Lokasi Baru', required: true }, { key: 'pj_baru', label: 'PJ Baru', required: true },
          { key: 'tanggal', label: 'Tanggal', type: 'date', required: true }, { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => { const b = bmdList.find(x => x.id_bmd === draft.id_bmd); addMutasiBMD({ ...draft, nama_barang: b?.nama_barang || '', lokasi_lama: b?.lokasi || '', pj_lama: b?.penanggung_jawab || '' } as unknown as Parameters<typeof addMutasiBMD>[0]); }} onUpdate={(id,draft) => { const b = bmdList.find(x => x.id_bmd === draft.id_bmd); updateMutasiBMD(id, { ...draft, nama_barang: b?.nama_barang || '' } as Parameters<typeof updateMutasiBMD>[1]); }} onDelete={deleteMutasiBMD} />}
      {subSection === 'pemeliharaan' && <RecordCrudPanel title="Pemeliharaan BMD" records={pemeliharaanBMDList} idKey="id_pemeliharaan" labelKey="nama_barang"
        defaults={{ id_bmd: bmdList[0]?.id_bmd || '', jenis_pemeliharaan: '', tanggal: new Date().toISOString().slice(0,10), pelaksana: '', biaya: 0, status: 'Diajukan', hasil: '' }}
        fields={[
          { key: 'id_bmd', label: 'Aset', required: true, options: bmdList.map(b => ({ value: b.id_bmd, label: b.nama_barang })) },
          { key: 'jenis_pemeliharaan', label: 'Jenis', required: true }, { key: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { key: 'pelaksana', label: 'Pelaksana', required: true }, { key: 'biaya', label: 'Biaya', type: 'number' },
          { key: 'status', label: 'Status', options: ['Diajukan','Dikerjakan','Selesai'].map(value => ({ value, label: value })) },
          { key: 'hasil', label: 'Hasil', type: 'textarea' }
        ]} onAdd={draft => { const b = bmdList.find(x => x.id_bmd === draft.id_bmd); addPemeliharaanBMD({ ...draft, nama_barang: b?.nama_barang || '' } as unknown as Parameters<typeof addPemeliharaanBMD>[0]); }} onUpdate={(id,draft) => { const b = bmdList.find(x => x.id_bmd === draft.id_bmd); updatePemeliharaanBMD(id, { ...draft, nama_barang: b?.nama_barang || '' } as Parameters<typeof updatePemeliharaanBMD>[1]); }} onDelete={deletePemeliharaanBMD} />}
      {subSection === 'inventaris' && <RecordCrudPanel title="Inventarisasi BMD" records={inventarisasiBMDList} idKey="id_inventaris" labelKey="nama_barang"
        defaults={{ id_bmd: bmdList[0]?.id_bmd || '', tanggal_pemeriksaan: new Date().toISOString().slice(0,10), petugas: '', kondisi_aktual: 'Baik', hasil_pemeriksaan: '', keterangan: '' }}
        fields={[
          { key: 'id_bmd', label: 'Aset', required: true, options: bmdList.map(b => ({ value: b.id_bmd, label: b.nama_barang })) },
          { key: 'tanggal_pemeriksaan', label: 'Tanggal', type: 'date', required: true }, { key: 'petugas', label: 'Petugas', required: true },
          { key: 'kondisi_aktual', label: 'Kondisi', options: ['Baik','Cukup','Rusak Ringan','Rusak Berat'].map(value => ({ value, label: value })) },
          { key: 'hasil_pemeriksaan', label: 'Hasil', type: 'textarea', required: true }, { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => { const b = bmdList.find(x => x.id_bmd === draft.id_bmd); addInventarisasiBMD({ ...draft, nama_barang: b?.nama_barang || '' } as unknown as Parameters<typeof addInventarisasiBMD>[0]); }} onUpdate={(id,draft) => { const b = bmdList.find(x => x.id_bmd === draft.id_bmd); updateInventarisasiBMD(id, { ...draft, nama_barang: b?.nama_barang || '' } as Parameters<typeof updateInventarisasiBMD>[1]); }} onDelete={deleteInventarisasiBMD} />}

      {/* 1. MASTER BMD TABLE */}
      {subSection === 'master' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-800">Buku Induk Barang Milik Daerah (KIB)</h3>
            </div>
            <div className="text-xs font-bold text-emerald-700">
              Total Nilai Buku: Rp {(totalNilaiBMD || 0).toLocaleString('id-ID')}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Kode & NUP</th>
                  <th className="px-4 py-3">Nama Barang & Merk/Tipe</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Tahun & Nilai Perolehan</th>
                  <th className="px-4 py-3">Kondisi Fisik</th>
                  <th className="px-4 py-3">Lokasi / Penanggung Jawab</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {bmdList
                  .filter(
                    (b) =>
                      b.nama_barang.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      b.kode_barang.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      b.lokasi.toLowerCase().includes(searchKeyword.toLowerCase())
                  )
                  .map((item) => (
                    <tr key={item.id_bmd} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-mono font-semibold text-slate-900">{item.kode_barang}</div>
                        <div className="text-[11px] text-slate-500 font-mono">NUP: {item.nup}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{item.nama_barang}</div>
                        <div className="text-[11px] text-slate-500">{item.merk_tipe}</div>
                      </td>
                      <td className="px-4 py-3">{item.kategori}</td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-800">Rp {(item.nilai_perolehan ?? 0).toLocaleString('id-ID')}</div>
                        <div className="text-[11px] text-slate-500">Tahun: {item.tahun_perolehan}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            item.kondisi === 'Baik'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.kondisi === 'Rusak Ringan'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {item.kondisi}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-800">{item.lokasi}</div>
                        <div className="text-[11px] text-slate-500">PJ: {item.penanggung_jawab}</div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus data aset "${item.nama_barang}"?`)) {
                              deleteBMD(item.id_bmd);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Aset"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. MUTASI BMD */}
      {subSection === 'mutasi' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-800">Riwayat Mutasi & Pemindahan Fisik BMD</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{mutasiBMDList.length} Mutasi</span>
          </div>
          <div className="divide-y divide-slate-200">
            {mutasiBMDList
              .filter((m) => m.nama_barang.toLowerCase().includes(searchKeyword.toLowerCase()))
              .map((m) => (
                <div key={m.id_mutasi} className="p-4 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{m.nama_barang}</div>
                    <div className="text-[11px] text-slate-500">Tgl: {m.tanggal} • {m.jenis_mutasi}</div>
                    <div className="text-xs text-amber-700 font-medium mt-1">
                      {m.lokasi_lama} ➔ <span className="underline font-semibold">{m.lokasi_baru}</span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">Keterangan: {m.keterangan || '-'}</div>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <div>PJ Baru: {m.pj_baru}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 3. PEMELIHARAAN BMD */}
      {subSection === 'pemeliharaan' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-800">Kartu Pemeliharaan & Servis Aset</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{pemeliharaanBMDList.length} Pekerjaan Servis</span>
          </div>
          <div className="divide-y divide-slate-200">
            {pemeliharaanBMDList
              .filter((p) => p.nama_barang.toLowerCase().includes(searchKeyword.toLowerCase()))
              .map((p) => (
                <div key={p.id_pemeliharaan} className="p-4 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{p.nama_barang}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{p.jenis_pemeliharaan}</div>
                    <div className="text-[11px] text-slate-500 mt-1">Pelaksana: {p.pelaksana} • Tanggal: {p.tanggal}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-emerald-700">Rp {(p.biaya ?? 0).toLocaleString('id-ID')}</div>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[10px] font-semibold">
                      {p.status}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 4. SENSUS & INVENTARISASI */}
      {subSection === 'inventaris' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-800">Hasil Sensus & Verifikasi Lapangan BMD</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{inventarisasiBMDList.length} Hasil Verifikasi</span>
          </div>
          <div className="divide-y divide-slate-200">
            {inventarisasiBMDList
              .filter((inv) => inv.nama_barang.toLowerCase().includes(searchKeyword.toLowerCase()))
              .map((inv) => (
                <div key={inv.id_inventaris} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{inv.nama_barang}</div>
                    <div className="text-[11px] text-slate-500">Tgl Sensus: {inv.tanggal_pemeriksaan} • Petugas: {inv.petugas}</div>
                    <div className="text-xs text-slate-600 mt-1">Hasil: {inv.hasil_pemeriksaan}</div>
                  </div>
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded text-xs font-semibold">
                    Kondisi: {inv.kondisi_aktual}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* MODAL REGISTRASI BMD */}
      {showModal === 'bmd' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Package className="w-5 h-5 text-amber-600" />
                  Registrasi Aset Barang Milik Daerah (BMD)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Pencatatan item inventaris ke dalam Buku Induk KIB</p>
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
                addBMD({
                  kode_barang: formBMD.kode_barang,
                  nup: formBMD.nup,
                  nama_barang: formBMD.nama_barang,
                  kategori: formBMD.kategori,
                  merk_tipe: formBMD.merk_type,
                  tahun_perolehan: Number(formBMD.tahun_perolehan),
                  kondisi: formBMD.kondisi,
                  status: 'Digunakan',
                  lokasi: formBMD.lokasi,
                  penanggung_jawab: formBMD.penanggung_jawab,
                  nilai_perolehan: Number(formBMD.nilai_perolehan),
                  keterangan: formBMD.keterangan
                });
                setShowModal(null);
                setFormBMD({
                  kode_barang: '',
                  nup: '',
                  nama_barang: '',
                  kategori: 'Peralatan & Mesin',
                  merk_type: '',
                  tahun_perolehan: new Date().getFullYear(),
                  kondisi: 'Baik',
                  lokasi: 'Kantor DISPORA Kota Cirebon',
                  penanggung_jawab: 'Pengurus Barang',
                  nilai_perolehan: 0,
                  keterangan: ''
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Kode Barang / Rekening Aset *</label>
                  <input
                    type="text"
                    required
                    placeholder="02.03.01.02.001"
                    value={formBMD.kode_barang}
                    onChange={(e) => setFormBMD({ ...formBMD, kode_barang: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">NUP (Nomor Urut Pendaftaran) *</label>
                  <input
                    type="text"
                    required
                    placeholder="0001"
                    value={formBMD.nup}
                    onChange={(e) => setFormBMD({ ...formBMD, nup: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Nama Barang / Aset *</label>
                <input
                  type="text"
                  required
                  placeholder="Laptop Operasional / Mobil Pick Up / Matras Senam"
                  value={formBMD.nama_barang}
                  onChange={(e) => setFormBMD({ ...formBMD, nama_barang: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Kategori KIB</label>
                  <select
                    value={formBMD.kategori}
                    onChange={(e) => setFormBMD({ ...formBMD, kategori: e.target.value as BarangBMD['kategori'] })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="Tanah">KIB A - Tanah</option>
                    <option value="Peralatan & Mesin">KIB B - Peralatan & Mesin</option>
                    <option value="Gedung & Bangunan">KIB C - Gedung & Bangunan</option>
                    <option value="Jalan, Irigasi & Jaringan">KIB D - Jalan, Jaringan & Venue</option>
                    <option value="Aset Tetap Lainnya">KIB E - Aset Tetap Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Merk / Tipe / Spesifikasi</label>
                  <input
                    type="text"
                    placeholder="Lenovo ThinkPad / Toyota Hilux / Standar Nasional"
                    value={formBMD.merk_type}
                    onChange={(e) => setFormBMD({ ...formBMD, merk_type: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tahun Perolehan</label>
                  <input
                    type="number"
                    value={formBMD.tahun_perolehan}
                    onChange={(e) => setFormBMD({ ...formBMD, tahun_perolehan: parseInt(e.target.value, 10) || 2026 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Kondisi Barang</label>
                  <select
                    value={formBMD.kondisi}
                    onChange={(e) => setFormBMD({ ...formBMD, kondisi: e.target.value as BarangBMD['kondisi'] })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="Baik">Baik</option>
                    <option value="Rusak Ringan">Rusak Ringan</option>
                    <option value="Rusak Berat">Rusak Berat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nilai Perolehan (Rp)</label>
                  <input
                    type="number"
                    placeholder="15000000"
                    value={formBMD.nilai_perolehan}
                    onChange={(e) => setFormBMD({ ...formBMD, nilai_perolehan: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Lokasi Fisik Barang</label>
                  <input
                    type="text"
                    placeholder="Ruang Sekretariat / Stadion Bima / Kolam Renang"
                    value={formBMD.lokasi}
                    onChange={(e) => setFormBMD({ ...formBMD, lokasi: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Penanggung Jawab Pemegang</label>
                  <input
                    type="text"
                    placeholder="Pengurus Barang / Kasubag Umum"
                    value={formBMD.penanggung_jawab}
                    onChange={(e) => setFormBMD({ ...formBMD, penanggung_jawab: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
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
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Simpan Aset BMD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
