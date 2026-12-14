import React, { useState } from 'react';
import {
  Mail,
  Send,
  FileText,
  Calendar,
  Plus,
  Search,
  Trash2,
  Download,
  X,
  FileCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { exportToJSON } from '../../utils/exportUtils';
import { SuratMasuk, SuratKeluar, Disposisi, SifatSurat, StatusSuratMasuk, StatusSuratKeluar } from '../../types';
import { RecordCrudPanel } from '../common/RecordCrudPanel';

export const SekretariatView: React.FC = () => {
  const {
    suratMasukList,
    suratKeluarList,
    disposisiList,
    agendaAdministrasiList,
    dokumenUmumList,
    addSuratMasuk,
    addSuratKeluar,
    addDisposisi,
    updateSuratMasuk, updateSuratKeluar, updateDisposisi,
    addAgendaAdministrasi, updateAgendaAdministrasi, deleteAgendaAdministrasi,
    addDokumenUmum, updateDokumenUmum, deleteDokumenUmum,
    deleteSuratMasuk,
    deleteSuratKeluar,
    deleteDisposisi
  } = useApp();

  const [subSection, setSubSection] = useState<'surat_masuk' | 'surat_keluar' | 'disposisi' | 'agenda' | 'arsip'>('surat_masuk');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showModal, setShowModal] = useState<string | null>(null);

  // Form State Surat Masuk
  const [formSuratMasuk, setFormSuratMasuk] = useState({
    nomor_surat: '',
    tanggal_surat: new Date().toISOString().split('T')[0],
    tanggal_terima: new Date().toISOString().split('T')[0],
    pengirim: '',
    perihal: '',
    sifat_surat: 'Biasa' as SifatSurat,
    status: 'Diterima' as StatusSuratMasuk,
    tujuan_disposisi: '',
    keterangan: ''
  });

  // Form State Surat Keluar
  const [formSuratKeluar, setFormSuratKeluar] = useState({
    nomor_surat: '',
    tanggal: new Date().toISOString().split('T')[0],
    tujuan: '',
    perihal: '',
    penanggung_jawab: 'Kepala Dinas',
    status: 'Konsep' as StatusSuratKeluar,
    keterangan: ''
  });

  // Form State Disposisi
  const [formDisposisi, setFormDisposisi] = useState({
    id_surat: suratMasukList[0]?.id_surat || '',
    nomor_surat_ref: suratMasukList[0]?.nomor_surat || '',
    perihal_ref: suratMasukList[0]?.perihal || '',
    dari: 'Kepala Dinas',
    ditujukan_kepada: 'Sekretaris Dinas',
    instruksi: '',
    tanggal_disposisi: new Date().toISOString().split('T')[0],
    deadline: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    status: 'Belum ditindaklanjuti' as Disposisi['status'],
    catatan: ''
  });

  // Calculate quick metrics
  const totalMasuk = suratMasukList.length;
  const totalKeluar = suratKeluarList.length;
  const totalDisposisi = disposisiList.length;
  const totalDokumen = dokumenUmumList.length;

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-blue-500/20 text-blue-300 border border-blue-400/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                Sekretariat Dinas
              </span>
              <span className="text-xs text-slate-400">DISPORA Kota Cirebon</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Umum & Tata Persuratan Kedinasan
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Registrasi surat masuk & keluar, alur lembar disposisi pimpinan, buku agenda administrasi kedinasan, serta repositori dokumen & arsip digital dinas.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 backdrop-blur-sm">
            <div className="px-3 py-1.5">
              <span className="text-[11px] text-slate-400 block font-medium">Surat Masuk</span>
              <span className="text-lg font-bold text-blue-400">{totalMasuk}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Surat Keluar</span>
              <span className="text-lg font-bold text-indigo-400">{totalKeluar}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Disposisi</span>
              <span className="text-lg font-bold text-emerald-400">{totalDisposisi}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Arsip Dokumen</span>
              <span className="text-lg font-bold text-amber-400">{totalDokumen}</span>
            </div>
          </div>
        </div>

        {/* Persuratan Sub-Tabs Navigation */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-sekre-masuk"
            onClick={() => { setSubSection('surat_masuk'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'surat_masuk'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Mail className="w-4 h-4" />
            1. Surat Masuk ({totalMasuk})
          </button>

          <button
            id="tab-sekre-keluar"
            onClick={() => { setSubSection('surat_keluar'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'surat_keluar'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Send className="w-4 h-4" />
            2. Surat Keluar ({totalKeluar})
          </button>

          <button
            id="tab-sekre-disposisi"
            onClick={() => { setSubSection('disposisi'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'disposisi'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            3. Disposisi Pimpinan ({totalDisposisi})
          </button>

          <button
            id="tab-sekre-agenda"
            onClick={() => { setSubSection('agenda'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'agenda'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Calendar className="w-4 h-4" />
            4. Buku Agenda Administrasi ({agendaAdministrasiList.length})
          </button>

          <button
            id="tab-sekre-arsip"
            onClick={() => { setSubSection('arsip'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'arsip'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <FileText className="w-4 h-4" />
            5. Repositori Arsip Digital ({totalDokumen})
          </button>
        </div>
      </div>

      {/* Controls & Action Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={
              subSection === 'surat_masuk'
                ? 'Cari nomor surat / pengirim / perihal surat masuk...'
                : subSection === 'surat_keluar'
                ? 'Cari nomor surat / tujuan / perihal surat keluar...'
                : subSection === 'disposisi'
                ? 'Cari instruksi disposisi / perihal surat...'
                : 'Cari agenda / judul dokumen arsip...'
            }
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {subSection === 'surat_masuk' && (
            <button
              id="btn-catat-surat-masuk"
              onClick={() => setShowModal('surat_masuk')}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Catat Surat Masuk
            </button>
          )}

          {subSection === 'surat_keluar' && (
            <button
              id="btn-buat-surat-keluar"
              onClick={() => setShowModal('surat_keluar')}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Buat Surat Keluar
            </button>
          )}

          {subSection === 'disposisi' && (
            <button
              id="btn-instruksi-disposisi"
              onClick={() => setShowModal('disposisi')}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Instruksi Disposisi Baru
            </button>
          )}
        </div>
      </div>

      {subSection === 'surat_masuk' && <RecordCrudPanel title="Surat Masuk" records={suratMasukList} idKey="id_surat" labelKey="nomor_surat"
        defaults={formSuratMasuk} fields={[
          { key: 'nomor_surat', label: 'Nomor Surat', required: true }, { key: 'tanggal_surat', label: 'Tanggal Surat', type: 'date', required: true },
          { key: 'tanggal_terima', label: 'Tanggal Terima', type: 'date', required: true }, { key: 'pengirim', label: 'Pengirim', required: true },
          { key: 'perihal', label: 'Perihal', required: true }, { key: 'sifat_surat', label: 'Sifat', options: ['Biasa','Penting','Rahasia','Segera'].map(value => ({ value, label: value })) },
          { key: 'status', label: 'Status', options: ['Diterima','Didisposisi','Diproses','Selesai'].map(value => ({ value, label: value })) },
          { key: 'tujuan_disposisi', label: 'Tujuan Disposisi' }, { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => addSuratMasuk(draft as unknown as Omit<SuratMasuk, 'id_surat' | 'created_at'>)} onUpdate={(id,draft) => updateSuratMasuk(id, draft as Partial<SuratMasuk>)} onDelete={deleteSuratMasuk} />}
      {subSection === 'surat_keluar' && <RecordCrudPanel title="Surat Keluar" records={suratKeluarList} idKey="id_surat" labelKey="nomor_surat"
        defaults={formSuratKeluar} fields={[
          { key: 'nomor_surat', label: 'Nomor Surat', required: true }, { key: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { key: 'tujuan', label: 'Tujuan', required: true }, { key: 'perihal', label: 'Perihal', required: true },
          { key: 'penanggung_jawab', label: 'Penanggung Jawab', required: true },
          { key: 'status', label: 'Status', options: ['Konsep','Persetujuan','Terkirim'].map(value => ({ value, label: value })) },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => addSuratKeluar(draft as unknown as Omit<SuratKeluar, 'id_surat' | 'created_at'>)} onUpdate={(id,draft) => updateSuratKeluar(id, draft as Partial<SuratKeluar>)} onDelete={deleteSuratKeluar} />}
      {subSection === 'disposisi' && <RecordCrudPanel title="Disposisi" records={disposisiList} idKey="id_disposisi" labelKey="nomor_surat_ref"
        defaults={formDisposisi} fields={[
          { key: 'id_surat', label: 'Surat Masuk', required: true, options: suratMasukList.map(s => ({ value: s.id_surat, label: `${s.nomor_surat} - ${s.perihal}` })) },
          { key: 'dari', label: 'Dari', required: true }, { key: 'ditujukan_kepada', label: 'Kepada', required: true },
          { key: 'instruksi', label: 'Instruksi', type: 'textarea', required: true }, { key: 'tanggal_disposisi', label: 'Tanggal', type: 'date', required: true },
          { key: 'deadline', label: 'Batas Waktu', type: 'date', required: true },
          { key: 'status', label: 'Status', options: ['Belum ditindaklanjuti','Diproses','Selesai'].map(value => ({ value, label: value })) },
          { key: 'catatan', label: 'Catatan', type: 'textarea' }
        ]} onAdd={draft => { const s = suratMasukList.find(x => x.id_surat === draft.id_surat); addDisposisi({ ...draft, nomor_surat_ref: s?.nomor_surat || '', perihal_ref: s?.perihal || '' } as unknown as Omit<Disposisi,'id_disposisi'>); }} onUpdate={(id,draft) => { const s = suratMasukList.find(x => x.id_surat === draft.id_surat); updateDisposisi(id, { ...draft, nomor_surat_ref: s?.nomor_surat || '', perihal_ref: s?.perihal || '' } as Partial<Disposisi>); }} onDelete={deleteDisposisi} />}
      {subSection === 'agenda' && <RecordCrudPanel title="Agenda Administrasi" records={agendaAdministrasiList} idKey="id_agenda" labelKey="nama_agenda"
        defaults={{ nama_agenda: '', jenis_agenda: 'Rapat Internal', tanggal: new Date().toISOString().slice(0,10), waktu: '09:00', lokasi: '', penanggung_jawab: '', status: 'Direncanakan', keterangan: '' }}
        fields={[
          { key: 'nama_agenda', label: 'Nama Agenda', required: true }, { key: 'jenis_agenda', label: 'Jenis', options: ['Rapat Internal','Rakor Lintas Sektor','Audiensi','Upacara / Apel','Bimtek'].map(value => ({ value, label: value })) },
          { key: 'tanggal', label: 'Tanggal', type: 'date', required: true }, { key: 'waktu', label: 'Waktu', type: 'time', required: true },
          { key: 'lokasi', label: 'Lokasi', required: true }, { key: 'penanggung_jawab', label: 'Penanggung Jawab', required: true },
          { key: 'status', label: 'Status', options: ['Direncanakan','Berjalan','Selesai','Dibatalkan'].map(value => ({ value, label: value })) },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => addAgendaAdministrasi(draft as unknown as Parameters<typeof addAgendaAdministrasi>[0])} onUpdate={(id,draft) => updateAgendaAdministrasi(id, draft as Parameters<typeof updateAgendaAdministrasi>[1])} onDelete={deleteAgendaAdministrasi} />}
      {subSection === 'arsip' && <RecordCrudPanel title="Metadata Arsip" records={dokumenUmumList} idKey="id_dokumen" labelKey="judul"
        defaults={{ judul: '', kategori: 'Surat', nomor_dokumen: '', tanggal: new Date().toISOString().slice(0,10), file_nama: '', ukuran_kb: 0, uploaded_by: 'Admin', keterangan: '' }}
        fields={[
          { key: 'judul', label: 'Judul', required: true }, { key: 'kategori', label: 'Kategori', options: ['Surat','Undangan','Disposisi','Notulen','Berita Acara','Dokumen Lain'].map(value => ({ value, label: value })) },
          { key: 'nomor_dokumen', label: 'Nomor Dokumen' }, { key: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { key: 'file_nama', label: 'Nama Berkas', required: true }, { key: 'ukuran_kb', label: 'Ukuran KB', type: 'number' },
          { key: 'uploaded_by', label: 'Pengunggah', required: true }, { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => addDokumenUmum(draft as unknown as Parameters<typeof addDokumenUmum>[0])} onUpdate={(id,draft) => updateDokumenUmum(id, draft as Parameters<typeof updateDokumenUmum>[1])} onDelete={deleteDokumenUmum} />}

      {/* 1. SURAT MASUK */}
      {subSection === 'surat_masuk' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Daftar Registrasi Surat Masuk Kedinasan</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{suratMasukList.length} Surat Masuk</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Nomor & Tgl Surat</th>
                  <th className="px-4 py-3">Pengirim</th>
                  <th className="px-4 py-3">Perihal & Keterangan</th>
                  <th className="px-4 py-3">Sifat</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {suratMasukList
                  .filter(
                    (s) =>
                      s.nomor_surat.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      s.pengirim.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      s.perihal.toLowerCase().includes(searchKeyword.toLowerCase())
                  )
                  .map((item) => (
                    <tr key={item.id_surat} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-mono font-semibold text-slate-900">{item.nomor_surat}</div>
                        <div className="text-[11px] text-slate-500">Tgl: {item.tanggal_surat}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-800">{item.pengirim}</div>
                        <div className="text-[11px] text-slate-500">Diterima: {item.tanggal_terima}</div>
                      </td>
                      <td className="px-4 py-3 max-w-sm">
                        <div className="font-semibold text-slate-900">{item.perihal}</div>
                        {item.keterangan && <div className="text-[11px] text-slate-500">{item.keterangan}</div>}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            (item.sifat_surat || item.sifat) === 'Segera'
                              ? 'bg-rose-100 text-rose-800'
                              : (item.sifat_surat || item.sifat) === 'Penting' || (item.sifat_surat || item.sifat) === 'Rahasia'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.sifat_surat || item.sifat || 'Biasa'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            item.status === 'Selesai'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.status === 'Didisposisi' || item.status === 'Diproses'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus data surat masuk: ${item.nomor_surat}?`)) {
                              deleteSuratMasuk(item.id_surat);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Surat Masuk"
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

      {/* 2. SURAT KELUAR */}
      {subSection === 'surat_keluar' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Send className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800">Daftar Surat Keluar Kedinasan</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{suratKeluarList.length} Surat Keluar</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Nomor & Tgl Surat</th>
                  <th className="px-4 py-3">Tujuan Surat</th>
                  <th className="px-4 py-3">Perihal</th>
                  <th className="px-4 py-3">Penanggung Jawab</th>
                  <th className="px-4 py-3">Status Surat</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {suratKeluarList
                  .filter(
                    (s) =>
                      s.nomor_surat.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      s.tujuan.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      s.perihal.toLowerCase().includes(searchKeyword.toLowerCase())
                  )
                  .map((item) => (
                    <tr key={item.id_surat} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-mono font-semibold text-slate-900">{item.nomor_surat}</div>
                        <div className="text-[11px] text-slate-500">Tgl: {item.tanggal}</div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{item.tujuan}</td>
                      <td className="px-4 py-3 max-w-sm">
                        <div className="font-medium text-slate-900">{item.perihal}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{item.penanggung_jawab}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            item.status === 'Terkirim'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.status === 'Persetujuan'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus surat keluar: ${item.nomor_surat}?`)) {
                              deleteSuratKeluar(item.id_surat);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Surat Keluar"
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

      {/* 3. DISPOSISI PIMPINAN */}
      {subSection === 'disposisi' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-800">Lembar Instruksi Disposisi Kepala Dinas</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{disposisiList.length} Lembar Disposisi</span>
          </div>

          <div className="divide-y divide-slate-200">
            {disposisiList.map((disp) => {
              return (
                <div key={disp.id_disposisi} className="p-4 hover:bg-slate-50 transition-colors space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          {disp.nomor_surat_ref}
                        </span>
                        <span className="text-xs font-semibold text-slate-800">
                          Dari: <span className="text-slate-900 font-bold">{disp.dari}</span> ➔ Kepada: <span className="text-indigo-700 font-bold">{disp.ditujukan_kepada}</span>
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1">
                        Perihal: <span className="font-medium text-slate-900">{disp.perihal_ref}</span>
                      </div>
                    </div>
                    <div className="text-left sm:text-right flex items-center gap-2">
                      <div className="text-[11px] text-slate-500">
                        Batas Waktu: <span className="font-semibold text-rose-600">{disp.deadline}</span>
                      </div>
                      <button
                        onClick={() => {
                          if (window.confirm('Hapus lembar disposisi ini?')) {
                            deleteDisposisi(disp.id_disposisi);
                          }
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                        title="Hapus Disposisi"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs space-y-1">
                    <div className="font-semibold text-slate-700">Instruksi Tindak Lanjut:</div>
                    <div className="text-slate-800 italic">"{disp.instruksi}"</div>
                    {disp.catatan && (
                      <div className="text-slate-500 text-[11px] pt-1 border-t border-slate-200/50 mt-1">
                        Catatan Tambahan: {disp.catatan}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. AGENDA ADMINISTRASI */}
      {subSection === 'agenda' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Buku Agenda Administrasi & Kegiatan Dinas</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{agendaAdministrasiList.length} Agenda</span>
          </div>

          <div className="divide-y divide-slate-200">
            {agendaAdministrasiList
              .filter((a) => a.nama_agenda.toLowerCase().includes(searchKeyword.toLowerCase()))
              .map((agenda) => (
                <div key={agenda.id_agenda} className="p-4 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{agenda.nama_agenda}</span>
                      <span className="text-[10px] px-2 py-0.5 bg-blue-50 text-blue-700 font-semibold rounded border border-blue-200">
                        {agenda.jenis_agenda}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      📅 {agenda.tanggal} • ⏰ {agenda.waktu} • 📍 {agenda.lokasi}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Penanggung Jawab: {agenda.penanggung_jawab} {agenda.keterangan ? `• ${agenda.keterangan}` : ''}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold shrink-0 ${
                      agenda.status === 'Selesai'
                        ? 'bg-emerald-100 text-emerald-800'
                        : agenda.status === 'Berjalan'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {agenda.status}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 5. ARSIP DIGITAL */}
      {subSection === 'arsip' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Repositori Dokumen & Surat Keputusan (SK)</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{dokumenUmumList.length} Berkas Tersimpan</span>
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {dokumenUmumList
              .filter((dok) => dok.judul.toLowerCase().includes(searchKeyword.toLowerCase()))
              .map((dok) => (
                <div key={dok.id_dokumen} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 hover:bg-white hover:border-blue-300 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-800 font-semibold rounded">
                      {dok.kategori}
                    </span>
                    <span className="text-[10px] text-slate-400">{(dok.ukuran_kb / 1024).toFixed(1)} MB</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2">{dok.judul}</h4>
                  <div className="text-[11px] text-slate-500">No: {dok.nomor_dokumen || '-'}</div>
                  <div className="text-[11px] text-slate-500">Pengunggah: {dok.uploaded_by} | {dok.tanggal}</div>
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 truncate max-w-[140px]">{dok.file_nama}</span>
                    <button
                      onClick={() => exportToJSON(`arsip-${dok.id_dokumen}`, dok)}
                      title="Unduh metadata arsip; berkas PDF sumber tidak tersedia pada data contoh"
                      className="px-2 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      Data Arsip
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* MODAL: REGISTRASI SURAT MASUK */}
      {showModal === 'surat_masuk' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Mail className="w-5 h-5 text-blue-600" />
                  Registrasi Surat Masuk Kedinasan
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Catat surat resmi yang masuk ke DISPORA Kota Cirebon</p>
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
                addSuratMasuk({
                  nomor_surat: formSuratMasuk.nomor_surat,
                  tanggal_surat: formSuratMasuk.tanggal_surat,
                  tanggal_terima: formSuratMasuk.tanggal_terima,
                  pengirim: formSuratMasuk.pengirim,
                  perihal: formSuratMasuk.perihal,
                  sifat_surat: formSuratMasuk.sifat_surat,
                  status: formSuratMasuk.status,
                  tujuan_disposisi: formSuratMasuk.tujuan_disposisi,
                  keterangan: formSuratMasuk.keterangan
                });
                setShowModal(null);
                setFormSuratMasuk({
                  nomor_surat: '',
                  tanggal_surat: new Date().toISOString().split('T')[0],
                  tanggal_terima: new Date().toISOString().split('T')[0],
                  pengirim: '',
                  perihal: '',
                  sifat_surat: 'Biasa',
                  status: 'Diterima',
                  tujuan_disposisi: '',
                  keterangan: ''
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Nomor Surat Masuk *</label>
                <input
                  type="text"
                  required
                  placeholder="005/124/SETDA/2026"
                  value={formSuratMasuk.nomor_surat}
                  onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, nomor_surat: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Surat *</label>
                  <input
                    type="date"
                    required
                    value={formSuratMasuk.tanggal_surat}
                    onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, tanggal_surat: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Diterima *</label>
                  <input
                    type="date"
                    required
                    value={formSuratMasuk.tanggal_terima}
                    onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, tanggal_terima: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Instansi / Lembaga Pengirim *</label>
                <input
                  type="text"
                  required
                  placeholder="Sekretariat Daerah Kota Cirebon / Dispora Provinsi Jawa Barat"
                  value={formSuratMasuk.pengirim}
                  onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, pengirim: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Perihal Surat *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Undangan Rapat Koordinasi Pekan Olahraga Pelajar Daerah (POPDA)..."
                  value={formSuratMasuk.perihal}
                  onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, perihal: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Sifat Urgensi</label>
                  <select
                    value={formSuratMasuk.sifat_surat}
                    onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, sifat_surat: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Biasa">Biasa</option>
                    <option value="Penting">Penting</option>
                    <option value="Segera">Segera</option>
                    <option value="Rahasia">Rahasia</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Keterangan Tambahan</label>
                  <input
                    type="text"
                    placeholder="Lampiran berkas 1 bundel"
                    value={formSuratMasuk.keterangan}
                    onChange={(e) => setFormSuratMasuk({ ...formSuratMasuk, keterangan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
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
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Simpan Surat Masuk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BUAT SURAT KELUAR */}
      {showModal === 'surat_keluar' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Send className="w-5 h-5 text-blue-600" />
                  Buat Surat Keluar Kedinasan
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Penomoran dan registrasi surat dinas keluar</p>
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
                addSuratKeluar({
                  nomor_surat: formSuratKeluar.nomor_surat,
                  tanggal: formSuratKeluar.tanggal,
                  tujuan: formSuratKeluar.tujuan,
                  perihal: formSuratKeluar.perihal,
                  penanggung_jawab: formSuratKeluar.penanggung_jawab,
                  status: formSuratKeluar.status,
                  keterangan: formSuratKeluar.keterangan
                });
                setShowModal(null);
                setFormSuratKeluar({
                  nomor_surat: '',
                  tanggal: new Date().toISOString().split('T')[0],
                  tujuan: '',
                  perihal: '',
                  penanggung_jawab: 'Kepala Dinas',
                  status: 'Konsep',
                  keterangan: ''
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Nomor Surat Keluar *</label>
                <input
                  type="text"
                  required
                  placeholder="426/045-DISPORA/2026"
                  value={formSuratKeluar.nomor_surat}
                  onChange={(e) => setFormSuratKeluar({ ...formSuratKeluar, nomor_surat: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Surat *</label>
                  <input
                    type="date"
                    required
                    value={formSuratKeluar.tanggal}
                    onChange={(e) => setFormSuratKeluar({ ...formSuratKeluar, tanggal: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tujuan Surat *</label>
                  <input
                    type="text"
                    required
                    placeholder="Seluruh Pengcab Olahraga Kota Cirebon"
                    value={formSuratKeluar.tujuan}
                    onChange={(e) => setFormSuratKeluar({ ...formSuratKeluar,笔tujuan: e.target.value } as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Perihal Surat *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Pemberitahuan Penjaringan Atlet Berprestasi Tahun 2026..."
                  value={formSuratKeluar.perihal}
                  onChange={(e) => setFormSuratKeluar({ ...formSuratKeluar, perihal: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Penanggung Jawab / Penandatangan</label>
                  <select
                    value={formSuratKeluar.penanggung_jawab}
                    onChange={(e) => setFormSuratKeluar({ ...formSuratKeluar, penanggung_jawab: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Kepala Dinas">Kepala Dinas</option>
                    <option value="Sekretaris Dinas a.n Kepala Dinas">Sekretaris Dinas a.n Kepala Dinas</option>
                    <option value="Kepala Bidang Kepemudaan">Kepala Bidang Kepemudaan</option>
                    <option value="Kepala Bidang Keolahragaan">Kepala Bidang Keolahragaan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Status Surat</label>
                  <select
                    value={formSuratKeluar.status}
                    onChange={(e) => setFormSuratKeluar({ ...formSuratKeluar, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Konsep">Konsep (Draft)</option>
                    <option value="Persetujuan">Persetujuan Paraf</option>
                    <option value="Terkirim">Terkirim ke Tujuan</option>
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
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Simpan Surat Keluar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: INSTRUKSI DISPOSISI */}
      {showModal === 'disposisi' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-blue-600" />
                  Instruksi Lembar Disposisi Kepala Dinas
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Berikan instruksi tindak lanjut surat masuk kepada pejabat terkait</p>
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
                addDisposisi({
                  id_surat: formDisposisi.id_surat,
                  nomor_surat_ref: formDisposisi.nomor_surat_ref,
                  perihal_ref: formDisposisi.perihal_ref,
                  dari: formDisposisi.dari,
                  ditujukan_kepada: formDisposisi.ditujukan_kepada,
                  instruksi: formDisposisi.instruksi,
                  tanggal_disposisi: formDisposisi.tanggal_disposisi,
                  deadline: formDisposisi.deadline,
                  status: formDisposisi.status,
                  catatan: formDisposisi.catatan
                });
                setShowModal(null);
                setFormDisposisi({
                  id_surat: suratMasukList[0]?.id_surat || '',
                  nomor_surat_ref: suratMasukList[0]?.nomor_surat || '',
                  perihal_ref: suratMasukList[0]?.perihal || '',
                  dari: 'Kepala Dinas',
                  ditujukan_kepada: 'Sekretaris Dinas',
                  instruksi: '',
                  tanggal_disposisi: new Date().toISOString().split('T')[0],
                  deadline: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
                  status: 'Belum ditindaklanjuti',
                  catatan: ''
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Pilih Surat Masuk Terkait *</label>
                <select
                  required
                  value={formDisposisi.id_surat}
                  onChange={(e) => {
                    const sel = suratMasukList.find((s) => s.id_surat === e.target.value);
                    setFormDisposisi({
                      ...formDisposisi,
                      id_surat: e.target.value,
                      nomor_surat_ref: sel?.nomor_surat || '',
                      perihal_ref: sel?.perihal || ''
                    });
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">-- Pilih Surat Masuk --</option>
                  {suratMasukList.map((s) => (
                    <option key={s.id_surat} value={s.id_surat}>
                      [{s.nomor_surat}] {s.pengirim} - {s.perihal}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Dari (Pejabat Pemberi Disposisi) *</label>
                  <input
                    type="text"
                    required
                    value={formDisposisi.dari}
                    onChange={(e) => setFormDisposisi({ ...formDisposisi, dari: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Ditujukan Kepada *</label>
                  <select
                    value={formDisposisi.ditujukan_kepada}
                    onChange={(e) => setFormDisposisi({ ...formDisposisi, ditujukan_kepada: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Sekretaris Dinas">Sekretaris Dinas</option>
                    <option value="Kepala Bidang Kepemudaan">Kepala Bidang Kepemudaan</option>
                    <option value="Kepala Bidang Keolahragaan">Kepala Bidang Keolahragaan</option>
                    <option value="Kepala UPTD Sarpras Olahraga">Kepala UPTD Sarpras Olahraga</option>
                    <option value="Kasubag Umum & Kepegawaian">Kasubag Umum & Kepegawaian</option>
                    <option value="Kasubag Keuangan">Kasubag Keuangan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Disposisi</label>
                  <input
                    type="date"
                    value={formDisposisi.tanggal_disposisi}
                    onChange={(e) => setFormDisposisi({ ...formDisposisi, tanggal_disposisi: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Batas Waktu (Deadline)</label>
                  <input
                    type="date"
                    value={formDisposisi.deadline}
                    onChange={(e) => setFormDisposisi({ ...formDisposisi, deadline: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Instruksi Tindak Lanjut *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Pelajari dan koordinasikan dengan Pengcab terkait untuk tindak lanjut..."
                  value={formDisposisi.instruksi}
                  onChange={(e) => setFormDisposisi({ ...formDisposisi, instruksi: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Catatan Tambahan</label>
                <input
                  type="text"
                  placeholder="Laporkan perkembangannya sebelum hari Jumat"
                  value={formDisposisi.catatan}
                  onChange={(e) => setFormDisposisi({ ...formDisposisi, catatan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500"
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
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Terbitkan Disposisi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
