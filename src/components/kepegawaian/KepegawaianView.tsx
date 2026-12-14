import React, { useState } from 'react';
import {
  Users2,
  Calendar,
  ShieldCheck,
  TrendingUp,
  Search,
  Plus,
  Trash2,
  X,
  UserCheck,
  FileText,
  Award,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Pegawai, CutiIzin, SuratTugas, STATUS_KEPEGAWAIAN_OPTIONS } from '../../types';
import { RecordCrudPanel } from '../common/RecordCrudPanel';

export const KepegawaianView: React.FC = () => {
  const {
    pegawaiList,
    cutiList,
    suratTugasList,
    pelatihanList,
    addPegawai,
    updatePegawai,
    deletePegawai,
    addCuti,
    updateCuti,
    deleteCuti,
    addSuratTugas, updateSuratTugas, deleteSuratTugas,
    addPelatihan, updatePelatihan, deletePelatihan
  } = useApp();

  const [subSection, setSubSection] = useState<'pegawai' | 'cuti' | 'tugas' | 'pelatihan'>('pegawai');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showModal, setShowModal] = useState<string | null>(null);

  // Form States
  const [formPegawai, setFormPegawai] = useState({
    nip: '',
    nama: '',
    jabatan: '',
    bidang: 'Sekretariat' as Pegawai['bidang'],
    sub_bidang: 'Umum',
    pangkat_golongan: 'Penata Muda / III.a',
    status_kepegawaian: 'PNS' as Pegawai['status_kepegawaian'],
    no_hp: '',
    email: '',
    tanggal_masuk: new Date().toISOString().split('T')[0]
  });

  const [formCuti, setFormCuti] = useState({
    id_pegawai: '',
    nama_pegawai: '',
    jenis: 'Cuti Tahunan' as CutiIzin['jenis'],
    tanggal_mulai: new Date().toISOString().split('T')[0],
    tanggal_selesai: new Date().toISOString().split('T')[0],
    jumlah_hari: 1,
    alasan: '',
    status: 'Diajukan' as CutiIzin['status']
  });

  const [formTugas, setFormTugas] = useState({
    nomor_surat: `800/${Math.floor(100 + Math.random() * 900)}-ST/DISPORA/${new Date().getFullYear()}`,
    tujuan: '',
    kegiatan: '',
    maksud_tugas: '',
    lokasi: '',
    pegawai_ditugaskan: [] as string[],
    tanggal_mulai: new Date().toISOString().split('T')[0],
    tanggal_selesai: new Date().toISOString().split('T')[0],
    anggaran_pembebanan: 'DPA-SKPD Dispora Kota Cirebon',
    status: 'Berjalan' as SuratTugas['status']
  });

  // Metrics
  const totalPNS = pegawaiList.filter((p) => p.status_kepegawaian === 'PNS').length;
  const totalP3KPW = pegawaiList.filter((p) => p.status_kepegawaian === 'P3KPW').length;
  const totalPJLP = pegawaiList.filter((p) => p.status_kepegawaian === 'PJLP').length;
  const totalStatusLama = pegawaiList.length - totalPNS - totalP3KPW - totalPJLP;
  const editablePegawaiList = pegawaiList.map((pegawai) => ({
    ...pegawai,
    status_kepegawaian: STATUS_KEPEGAWAIAN_OPTIONS.some((status) => status === pegawai.status_kepegawaian)
      ? pegawai.status_kepegawaian
      : ''
  }));
  const cutiMenunggu = cutiList.filter((c) => c.status === 'Diajukan').length;

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-indigo-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Users2 className="w-3.5 h-3.5" />
                Modul Kepegawaian
              </span>
              <span className="text-xs text-slate-400">DISPORA Kota Cirebon</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Manajemen Kepegawaian & SDM Aparatur
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Pengelolaan biodata pegawai PNS, P3KPW, dan PJLP, pengajuan cuti/izin, register surat perintah tugas (SPT), serta riwayat diklat pengembangan kompetensi pegawai.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 backdrop-blur-sm">
            <div className="px-3 py-1.5">
              <span className="text-[11px] text-slate-400 block font-medium">Total Pegawai</span>
              <span className="text-lg font-bold text-white">{pegawaiList.length}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">PNS / P3KPW</span>
              <span className="text-lg font-bold text-indigo-400">{totalPNS + totalP3KPW}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">PJLP</span>
              <span className="text-lg font-bold text-emerald-400">{totalPJLP}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Cuti Menunggu</span>
              <span className="text-lg font-bold text-amber-400">{cutiMenunggu}</span>
            </div>
          </div>
        </div>

        {/* Sub Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-kepegawaian-pegawai"
            onClick={() => { setSubSection('pegawai'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'pegawai'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Users2 className="w-4 h-4" />
            1. Data Pegawai ({pegawaiList.length})
          </button>

          <button
            id="tab-kepegawaian-cuti"
            onClick={() => { setSubSection('cuti'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'cuti'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Calendar className="w-4 h-4" />
            2. Cuti & Izin ({cutiList.length})
          </button>

          <button
            id="tab-kepegawaian-tugas"
            onClick={() => { setSubSection('tugas'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'tugas'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            3. Surat Perintah Tugas ({suratTugasList.length})
          </button>

          <button
            id="tab-kepegawaian-pelatihan"
            onClick={() => { setSubSection('pelatihan'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              subSection === 'pelatihan'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            4. Riwayat Diklat & Bimtek ({pelatihanList.length})
          </button>
        </div>
      </div>

      {/* Content Controls & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={
              subSection === 'pegawai'
                ? 'Cari nama pegawai / NIP / jabatan...'
                : subSection === 'cuti'
                ? 'Cari pemohon cuti...'
                : 'Cari data riwayat...'
            }
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {subSection === 'pegawai' && (
            <button
              id="btn-tambah-pegawai"
              onClick={() => setShowModal('pegawai')}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Pegawai
            </button>
          )}
          {subSection === 'cuti' && (
            <button
              id="btn-tambah-cuti"
              onClick={() => setShowModal('cuti')}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Pengajuan Cuti/Izin
            </button>
          )}
          {subSection === 'tugas' && (
            <button
              id="btn-tambah-spt"
              onClick={() => setShowModal('tugas')}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Terbitkan SPT
            </button>
          )}
        </div>
      </div>

      {subSection === 'pegawai' && <RecordCrudPanel title="Pegawai" records={editablePegawaiList} idKey="id_pegawai" labelKey="nama"
        defaults={formPegawai} fields={[
          { key: 'nip', label: 'NIP', required: true }, { key: 'nama', label: 'Nama', required: true },
          { key: 'jabatan', label: 'Jabatan', required: true }, { key: 'bidang', label: 'Bidang' }, { key: 'sub_bidang', label: 'Sub Bidang' },
          { key: 'pangkat_golongan', label: 'Pangkat/Golongan' }, { key: 'status_kepegawaian', label: 'Status Kepegawaian', required: true, options: STATUS_KEPEGAWAIAN_OPTIONS.map(value => ({ value, label: value })) },
          { key: 'tanggal_masuk', label: 'Tanggal Masuk', type: 'date' }, { key: 'no_hp', label: 'No HP' }, { key: 'email', label: 'Email' }
        ]} onAdd={draft => addPegawai(draft as unknown as Parameters<typeof addPegawai>[0])} onUpdate={(id,draft) => updatePegawai(id, draft as Partial<Pegawai>)} onDelete={deletePegawai} />}
      {subSection === 'cuti' && <RecordCrudPanel title="Cuti dan Izin" records={cutiList} idKey="id_cuti" labelKey="nama_pegawai"
        defaults={{ id_pegawai: pegawaiList[0]?.id_pegawai || '', jenis: 'Cuti Tahunan', tanggal_mulai: new Date().toISOString().slice(0,10), tanggal_selesai: new Date().toISOString().slice(0,10), lama_hari: 1, alasan: '', status: 'Diajukan' }}
        fields={[
          { key: 'id_pegawai', label: 'Pegawai', required: true, options: pegawaiList.map(p => ({ value: p.id_pegawai, label: p.nama })) },
          { key: 'jenis', label: 'Jenis Cuti', options: ['Cuti Tahunan','Cuti Sakit','Cuti Alasan Penting','Cuti Melahirkan','Cuti Besar','Izin Dinas','Izin Tidak Masuk Kerja'].map(value => ({ value, label: value })) },
          { key: 'tanggal_mulai', label: 'Mulai', type: 'date', required: true }, { key: 'tanggal_selesai', label: 'Selesai', type: 'date', required: true },
          { key: 'lama_hari', label: 'Lama Hari', type: 'number', required: true }, { key: 'alasan', label: 'Alasan', type: 'textarea', required: true },
          { key: 'status', label: 'Status', options: ['Diajukan','Diproses','Disetujui','Ditolak','Selesai'].map(value => ({ value, label: value })) }
        ]} onAdd={draft => { const p = pegawaiList.find(x => x.id_pegawai === draft.id_pegawai); addCuti({ ...draft, nama_pegawai: p?.nama || '' } as unknown as Parameters<typeof addCuti>[0]); }} onUpdate={(id,draft) => { const p = pegawaiList.find(x => x.id_pegawai === draft.id_pegawai); updateCuti(id, { ...draft, nama_pegawai: p?.nama || '' } as Partial<CutiIzin>); }} onDelete={deleteCuti} />}
      {subSection === 'tugas' && <RecordCrudPanel title="Surat Tugas" records={suratTugasList} idKey="id_surat_tugas" labelKey="nomor_surat"
        defaults={{ nomor_surat: '', tujuan: '', kegiatan: '', maksud_tugas: '', lokasi: '', pegawai_ditugaskan: '', tanggal_mulai: new Date().toISOString().slice(0,10), tanggal_selesai: new Date().toISOString().slice(0,10), anggaran_pembebanan: 'DPA-SKPD Dispora', status: 'Berjalan' }}
        fields={[
          { key: 'nomor_surat', label: 'Nomor Surat', required: true }, { key: 'tujuan', label: 'Tujuan', required: true },
          { key: 'kegiatan', label: 'Kegiatan' }, { key: 'maksud_tugas', label: 'Maksud Tugas' }, { key: 'lokasi', label: 'Lokasi' },
          { key: 'pegawai_ditugaskan', label: 'Nama Pegawai (pisahkan koma)' },
          { key: 'tanggal_mulai', label: 'Mulai', type: 'date' }, { key: 'tanggal_selesai', label: 'Selesai', type: 'date' },
          { key: 'anggaran_pembebanan', label: 'Anggaran' }, { key: 'status', label: 'Status', options: ['Berjalan','Selesai','Dibatalkan'].map(value => ({ value, label: value })) }
        ]} onAdd={draft => addSuratTugas({ ...draft, pegawai_ditugaskan: String(draft.pegawai_ditugaskan || '').split(',').map(x => x.trim()).filter(Boolean) } as unknown as Parameters<typeof addSuratTugas>[0])} onUpdate={(id,draft) => updateSuratTugas(id, { ...draft, pegawai_ditugaskan: String(draft.pegawai_ditugaskan || '').split(',').map(x => x.trim()).filter(Boolean) } as Partial<SuratTugas>)} onDelete={deleteSuratTugas} />}
      {subSection === 'pelatihan' && <RecordCrudPanel title="Pelatihan Pegawai" records={pelatihanList} idKey="id_pelatihan" labelKey="nama_pelatihan"
        defaults={{ nama_pelatihan: '', id_pegawai: pegawaiList[0]?.id_pegawai || '', tanggal_mulai: new Date().toISOString().slice(0,10), tanggal_selesai: new Date().toISOString().slice(0,10), penyelenggara: '', hasil: '', jumlah_jam_jp: 0, nomor_sertifikat: '', sertifikat_url: '', keterangan: '' }}
        fields={[
          { key: 'nama_pelatihan', label: 'Nama Pelatihan', required: true }, { key: 'id_pegawai', label: 'Pegawai', required: true, options: pegawaiList.map(p => ({ value: p.id_pegawai, label: p.nama })) },
          { key: 'tanggal_mulai', label: 'Mulai', type: 'date' }, { key: 'tanggal_selesai', label: 'Selesai', type: 'date' },
          { key: 'penyelenggara', label: 'Penyelenggara', required: true }, { key: 'hasil', label: 'Hasil', required: true },
          { key: 'jumlah_jam_jp', label: 'Jam Pelajaran', type: 'number' }, { key: 'nomor_sertifikat', label: 'Nomor Sertifikat' },
          { key: 'sertifikat_url', label: 'Upload Sertifikat / Bukti Pelatihan', type: 'file', accept: '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png' },
          { key: 'keterangan', label: 'Keterangan', type: 'textarea' }
        ]} onAdd={draft => { const p = pegawaiList.find(x => x.id_pegawai === draft.id_pegawai); addPelatihan({ ...draft, nama_pegawai: p?.nama || '' } as unknown as Parameters<typeof addPelatihan>[0]); }} onUpdate={(id,draft) => { const p = pegawaiList.find(x => x.id_pegawai === draft.id_pegawai); updatePelatihan(id, { ...draft, nama_pegawai: p?.nama || '' } as Parameters<typeof updatePelatihan>[1]); }} onDelete={deletePelatihan} />}

      {/* 1. TABLE PEGAWAI */}
      {subSection === 'pegawai' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Users2 className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800">Daftar Pegawai DISPORA</h3>
            </div>
            <div className="flex items-center gap-2 text-xs flex-wrap">
              <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-md font-semibold">PNS: {totalPNS}</span>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-md font-semibold">P3KPW: {totalP3KPW}</span>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md font-semibold">PJLP: {totalPJLP}</span>
              {totalStatusLama > 0 && <span className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-md font-semibold">Status lama: {totalStatusLama}</span>}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Nama Pegawai & NIP</th>
                  <th className="px-4 py-3">Jabatan & Penempatan</th>
                  <th className="px-4 py-3">Golongan / Pangkat</th>
                  <th className="px-4 py-3">Status Kepegawaian</th>
                  <th className="px-4 py-3">Kontak & TMT</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pegawaiList
                  .filter(
                    (p) =>
                      (p.nama || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      (p.nip || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      (p.jabatan || '').toLowerCase().includes(searchKeyword.toLowerCase())
                  )
                  .map((pegawai) => (
                    <tr key={pegawai.id_pegawai} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{pegawai.nama}</div>
                        <div className="text-[11px] text-slate-500 font-mono">NIP: {pegawai.nip}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-800">{pegawai.jabatan}</div>
                        <div className="text-[11px] text-indigo-600">{pegawai.bidang} • {pegawai.sub_bidang || 'Utama'}</div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-700">{pegawai.pangkat_golongan}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            pegawai.status_kepegawaian === 'PNS'
                              ? 'bg-blue-100 text-blue-800'
                              : pegawai.status_kepegawaian === 'P3KPW'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {pegawai.status_kepegawaian}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-500">
                        <div>{pegawai.no_hp}</div>
                        <div>Masuk: {pegawai.tanggal_masuk}</div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus pegawai "${pegawai.nama}"?`)) {
                              deletePegawai(pegawai.id_pegawai);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Pegawai"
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

      {/* 2. TABLE CUTI & IZIN */}
      {subSection === 'cuti' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800">Monitoring Pengajuan Cuti & Izin Pegawai</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{cutiList.length} Pengajuan Tercatat</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Nama Pegawai</th>
                  <th className="px-4 py-3">Jenis Permohonan</th>
                  <th className="px-4 py-3">Rentang Tanggal</th>
                  <th className="px-4 py-3">Durasi</th>
                  <th className="px-4 py-3">Alasan</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi Verifikasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {cutiList
                  .filter((c) => (c.nama_pegawai || '').toLowerCase().includes(searchKeyword.toLowerCase()))
                  .map((cuti) => (
                    <tr key={cuti.id_cuti} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-slate-900">{cuti.nama_pegawai}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{cuti.jenis}</td>
                      <td className="px-4 py-3">{cuti.tanggal_mulai} s.d. {cuti.tanggal_selesai}</td>
                      <td className="px-4 py-3 font-bold text-indigo-600">{cuti.lama_hari} Hari</td>
                      <td className="px-4 py-3 max-w-xs">{cuti.alasan}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            cuti.status === 'Disetujui'
                              ? 'bg-emerald-100 text-emerald-800'
                              : cuti.status === 'Ditolak'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {cuti.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {cuti.status === 'Diajukan' && (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => updateCuti(cuti.id_cuti, { status: 'Disetujui' })}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-semibold transition-colors"
                            >
                              Setujui
                            </button>
                            <button
                              onClick={() => updateCuti(cuti.id_cuti, { status: 'Ditolak' })}
                              className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[10px] font-semibold transition-colors"
                            >
                              Tolak
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. TABLE SURAT TUGAS */}
      {subSection === 'tugas' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800">Register Surat Perintah Tugas (SPT) Dinas</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{suratTugasList.length} SPT</span>
          </div>
          <div className="divide-y divide-slate-200">
            {suratTugasList
              .filter(
                (st) =>
                  (st.tujuan || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                  (st.nomor_surat || '').toLowerCase().includes(searchKeyword.toLowerCase())
              )
              .map((st) => {
                const assignedList = Array.isArray(st.pegawai_ditugaskan) && st.pegawai_ditugaskan.length > 0
                  ? st.pegawai_ditugaskan
                  : (Array.isArray(st.nama_pegawai_list) && st.nama_pegawai_list.length > 0 ? st.nama_pegawai_list : []);
                const assignedText = assignedList.length > 0 ? assignedList.join(', ') : '-';
                const waktuText = st.tanggal_mulai && st.tanggal_selesai
                  ? `${st.tanggal_mulai} s.d. ${st.tanggal_selesai}`
                  : (st.tanggal || '-');
                const maksudText = st.maksud_tugas || st.kegiatan || '-';

                return (
                  <div key={st.id_surat_tugas} className="p-4 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs font-mono">{st.nomor_surat}</span>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-[10px] font-semibold">
                          {st.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-700 font-medium">Tujuan: {st.tujuan}</div>
                      <div className="text-xs text-slate-500">Maksud Tugas: {maksudText}</div>
                      <div className="text-[11px] text-indigo-600 font-medium">
                        Pegawai Ditugaskan: {assignedText}
                      </div>
                    </div>
                    <div className="text-right text-xs text-slate-500 shrink-0">
                      <div>Waktu: {waktuText}</div>
                      <div className="mt-1 font-semibold text-slate-800">Biaya: {st.anggaran_pembebanan || 'APBD Kota'}</div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* 4. TABLE PELATIHAN */}
      {subSection === 'pelatihan' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800">Riwayat Pengembangan Kompetensi & Bimtek</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{pelatihanList.length} Riwayat</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Nama Pegawai</th>
                  <th className="px-4 py-3">Nama Pelatihan / Diklat</th>
                  <th className="px-4 py-3">Penyelenggara</th>
                  <th className="px-4 py-3">Waktu & Durasi</th>
                  <th className="px-4 py-3">Sertifikat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pelatihanList
                  .filter(
                    (plt) =>
                      (plt.nama_pegawai || '').toLowerCase().includes(searchKeyword.toLowerCase()) ||
                      (plt.nama_pelatihan || '').toLowerCase().includes(searchKeyword.toLowerCase())
                  )
                  .map((plt) => {
                    const durasiText = plt.tanggal_mulai && plt.tanggal_selesai
                      ? `${plt.tanggal_mulai} s.d. ${plt.tanggal_selesai}`
                      : (plt.tanggal || '-');

                    return (
                      <tr key={plt.id_pelatihan} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-slate-900">{plt.nama_pegawai}</td>
                        <td className="px-4 py-3 font-medium text-slate-800">{plt.nama_pelatihan}</td>
                        <td className="px-4 py-3">{plt.penyelenggara}</td>
                        <td className="px-4 py-3">
                          {durasiText} {plt.jumlah_jam_jp ? `(${plt.jumlah_jam_jp} JP)` : ''}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-indigo-600">{plt.nomor_sertifikat || '-'}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH PEGAWAI */}
      {showModal === 'pegawai' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Users2 className="w-5 h-5 text-indigo-600" />
                  Tambah Data Pegawai Baru
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Entri data pegawai PNS, P3KPW, dan PJLP DISPORA Kota Cirebon</p>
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
                addPegawai({
                  nip: formPegawai.nip,
                  nama: formPegawai.nama,
                  jabatan: formPegawai.jabatan,
                  bidang: formPegawai.bidang,
                  sub_bidang: formPegawai.sub_bidang,
                  pangkat_golongan: formPegawai.pangkat_golongan,
                  status_kepegawaian: formPegawai.status_kepegawaian,
                  no_hp: formPegawai.no_hp,
                  email: formPegawai.email,
                  tanggal_masuk: formPegawai.tanggal_masuk
                });
                setShowModal(null);
                setFormPegawai({
                  nip: '',
                  nama: '',
                  jabatan: '',
                  bidang: 'Sekretariat',
                  sub_bidang: 'Umum',
                  pangkat_golongan: 'Penata Muda / III.a',
                  status_kepegawaian: 'PNS',
                  no_hp: '',
                  email: '',
                  tanggal_masuk: new Date().toISOString().split('T')[0]
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">NIP / Nomor Identitas Pegawai *</label>
                  <input
                    type="text"
                    required
                    placeholder="198501012010011001"
                    value={formPegawai.nip}
                    onChange={(e) => setFormPegawai({ ...formPegawai, nip: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nama Lengkap & Gelar *</label>
                  <input
                    type="text"
                    required
                    placeholder="Drs. Ahmad Fauzi, M.Si"
                    value={formPegawai.nama}
                    onChange={(e) => setFormPegawai({ ...formPegawai, nama: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Jabatan *</label>
                  <input
                    type="text"
                    required
                    placeholder="Pranata Hubungan Masyarakat"
                    value={formPegawai.jabatan}
                    onChange={(e) => setFormPegawai({ ...formPegawai, jabatan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Status Kepegawaian</label>
                  <select
                    value={formPegawai.status_kepegawaian}
                    onChange={(e) => setFormPegawai({ ...formPegawai, status_kepegawaian: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  >
                    {STATUS_KEPEGAWAIAN_OPTIONS.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Bidang Penempatan</label>
                  <select
                    value={formPegawai.bidang}
                    onChange={(e) => setFormPegawai({ ...formPegawai, bidang: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Sekretariat">Sekretariat</option>
                    <option value="Bidang Kepemudaan">Bidang Kepemudaan</option>
                    <option value="Bidang Keolahragaan">Bidang Keolahragaan</option>
                    <option value="UPTD / Sarpras">UPTD / Sarpras Olahraga</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Pangkat & Golongan</label>
                  <input
                    type="text"
                    placeholder="Pembina / IV.a"
                    value={formPegawai.pangkat_golongan}
                    onChange={(e) => setFormPegawai({ ...formPegawai, pangkat_golongan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">No. WhatsApp/HP</label>
                  <input
                    type="text"
                    placeholder="0812-xxxx-xxxx"
                    value={formPegawai.no_hp}
                    onChange={(e) => setFormPegawai({ ...formPegawai, no_hp: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Email Kedinasan</label>
                  <input
                    type="email"
                    placeholder="nama@cirebonkota.go.id"
                    value={formPegawai.email}
                    onChange={(e) => setFormPegawai({ ...formPegawai, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Mulai Tugas (TMT)</label>
                  <input
                    type="date"
                    value={formPegawai.tanggal_masuk}
                    onChange={(e) => setFormPegawai({ ...formPegawai, tanggal_masuk: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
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
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Simpan Pegawai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PENGAJUAN CUTI */}
      {showModal === 'cuti' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  Formulir Pengajuan Cuti / Izin Pegawai
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Permohonan cuti dinas pegawai DISPORA Kota Cirebon</p>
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
                addCuti({
                  id_pegawai: formCuti.id_pegawai || (pegawaiList[0]?.id_pegawai ?? 'PG-01'),
                  nama_pegawai: formCuti.nama_pegawai || (pegawaiList[0]?.nama ?? 'Pegawai DISPORA'),
                  jenis: formCuti.jenis,
                  tanggal_mulai: formCuti.tanggal_mulai,
                  tanggal_selesai: formCuti.tanggal_selesai,
                  lama_hari: Number(formCuti.jumlah_hari),
                  alasan: formCuti.alasan,
                  status: 'Diajukan'
                });
                setShowModal(null);
                setFormCuti({
                  id_pegawai: '',
                  nama_pegawai: '',
                  jenis: 'Cuti Tahunan',
                  tanggal_mulai: new Date().toISOString().split('T')[0],
                  tanggal_selesai: new Date().toISOString().split('T')[0],
                  jumlah_hari: 1,
                  alasan: '',
                  status: 'Diajukan'
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Nama Pegawai Pemohon *</label>
                <select
                  required
                  value={formCuti.id_pegawai}
                  onChange={(e) => {
                    const selected = pegawaiList.find((p) => p.id_pegawai === e.target.value);
                    setFormCuti({
                      ...formCuti,
                      id_pegawai: e.target.value,
                      nama_pegawai: selected ? selected.nama : ''
                    });
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="">-- Pilih Pegawai --</option>
                  {pegawaiList.map((p) => (
                    <option key={p.id_pegawai} value={p.id_pegawai}>
                      {p.nama} ({p.nip} - {p.jabatan})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Jenis Cuti / Izin</label>
                <select
                  value={formCuti.jenis}
                  onChange={(e) => setFormCuti({ ...formCuti, jenis: e.target.value as CutiIzin['jenis'] })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="Cuti Tahunan">Cuti Tahunan</option>
                  <option value="Cuti Sakit">Cuti Sakit</option>
                  <option value="Cuti Melahirkan">Cuti Melahirkan</option>
                  <option value="Cuti Alasan Penting">Cuti Karena Alasan Penting</option>
                  <option value="Cuti Besar">Cuti Besar</option>
                  <option value="Izin Tidak Masuk Kerja">Izin Tidak Masuk Kerja</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    required
                    value={formCuti.tanggal_mulai}
                    onChange={(e) => setFormCuti({ ...formCuti, tanggal_mulai: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Selesai</label>
                  <input
                    type="date"
                    required
                    value={formCuti.tanggal_selesai}
                    onChange={(e) => setFormCuti({ ...formCuti, tanggal_selesai: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Jumlah Hari Kerja</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formCuti.jumlah_hari}
                    onChange={(e) => setFormCuti({ ...formCuti, jumlah_hari: parseInt(e.target.value, 10) || 1 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Alasan Cuti / Keterangan *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Jelaskan keperluan cuti dan rencana pelimpahan tugas..."
                  value={formCuti.alasan}
                  onChange={(e) => setFormCuti({ ...formCuti, alasan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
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
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Ajukan Cuti
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: TERBITKAN SPT */}
      {showModal === 'tugas' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-base font-bold text-slate-900">Terbitkan Surat Perintah Tugas (SPT)</h3>
                <p className="text-xs text-slate-500 mt-0.5">Penugasan kedinasan resmi ASN / Non-ASN Dispora</p>
              </div>
              <button
                onClick={() => setShowModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addSuratTugas({
                  nomor_surat: formTugas.nomor_surat,
                  tanggal: formTugas.tanggal_mulai,
                  tanggal_mulai: formTugas.tanggal_mulai,
                  tanggal_selesai: formTugas.tanggal_selesai,
                  tujuan: formTugas.tujuan,
                  kegiatan: formTugas.maksud_tugas,
                  maksud_tugas: formTugas.maksud_tugas,
                  lokasi: formTugas.lokasi || formTugas.tujuan,
                  pegawai_ditugaskan: formTugas.pegawai_ditugaskan.length > 0 ? formTugas.pegawai_ditugaskan : ['Pegawai Dispora'],
                  nama_pegawai_list: formTugas.pegawai_ditugaskan.length > 0 ? formTugas.pegawai_ditugaskan : ['Pegawai Dispora'],
                  anggaran_pembebanan: formTugas.anggaran_pembebanan,
                  status: formTugas.status
                });
                setShowModal(null);
                setFormTugas({
                  nomor_surat: `800/${Math.floor(100 + Math.random() * 900)}-ST/DISPORA/${new Date().getFullYear()}`,
                  tujuan: '',
                  kegiatan: '',
                  maksud_tugas: '',
                  lokasi: '',
                  pegawai_ditugaskan: [],
                  tanggal_mulai: new Date().toISOString().split('T')[0],
                  tanggal_selesai: new Date().toISOString().split('T')[0],
                  anggaran_pembebanan: 'DPA-SKPD Dispora Kota Cirebon',
                  status: 'Berjalan'
                });
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Nomor SPT *</label>
                <input
                  type="text"
                  required
                  value={formTugas.nomor_surat}
                  onChange={(e) => setFormTugas({ ...formTugas, nomor_surat: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Tujuan Penugasan / Instansi *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dispora Provinsi Jawa Barat, Bandung"
                  value={formTugas.tujuan}
                  onChange={(e) => setFormTugas({ ...formTugas, tujuan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Maksud / Keperluan Tugas *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Contoh: Menghadiri Rapat Koordinasi Teknis Keolahragaan Se-Jabar"
                  value={formTugas.maksud_tugas}
                  onChange={(e) => setFormTugas({ ...formTugas, maksud_tugas: e.target.value, kegiatan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Pilih Pegawai yang Ditugaskan *</label>
                <div className="max-h-36 overflow-y-auto border border-slate-200 rounded-lg p-2 space-y-1 bg-slate-50">
                  {pegawaiList.map((p) => {
                    const isSelected = formTugas.pegawai_ditugaskan.includes(p.nama);
                    return (
                      <label
                        key={p.id_pegawai}
                        className="flex items-center gap-2 p-1.5 hover:bg-white rounded cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormTugas({
                                ...formTugas,
                                pegawai_ditugaskan: [...formTugas.pegawai_ditugaskan, p.nama]
                              });
                            } else {
                              setFormTugas({
                                ...formTugas,
                                pegawai_ditugaskan: formTugas.pegawai_ditugaskan.filter((name) => name !== p.nama)
                              });
                            }
                          }}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-slate-800 font-medium">{p.nama}</span>
                        <span className="text-slate-400 text-[10px]">({p.jabatan})</span>
                      </label>
                    );
                  })}
                </div>
                {formTugas.pegawai_ditugaskan.length > 0 && (
                  <div className="mt-1.5 text-[11px] text-indigo-600 font-medium">
                    {formTugas.pegawai_ditugaskan.length} pegawai terpilih
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Mulai *</label>
                  <input
                    type="date"
                    required
                    value={formTugas.tanggal_mulai}
                    onChange={(e) => setFormTugas({ ...formTugas, tanggal_mulai: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tanggal Selesai *</label>
                  <input
                    type="date"
                    required
                    value={formTugas.tanggal_selesai}
                    onChange={(e) => setFormTugas({ ...formTugas, tanggal_selesai: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Pembebanan Anggaran</label>
                  <input
                    type="text"
                    value={formTugas.anggaran_pembebanan}
                    onChange={(e) => setFormTugas({ ...formTugas, anggaran_pembebanan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Status Penugasan</label>
                  <select
                    value={formTugas.status}
                    onChange={(e) => setFormTugas({ ...formTugas, status: e.target.value as SuratTugas['status'] })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Berjalan">Berjalan</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Dibatalkan">Dibatalkan</option>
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
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Terbitkan SPT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
