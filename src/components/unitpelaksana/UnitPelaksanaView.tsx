import React, { useEffect, useState } from 'react';
import {
  Building,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Search,
  Filter,
  Users,
  Wrench,
  MapPin,
  FileText,
  DollarSign,
  ShieldCheck,
  Check,
  X,
  Trash2,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  SaranaPrasarana,
  PeminjamanSarana,
  PemeliharaanSarana
} from '../../types';
import { API_BASE_URL } from '../../services/api';
import { RecordCrudPanel } from '../common/RecordCrudPanel';

type UnitPelaksanaSubTab = 'sarana' | 'peminjaman' | 'jadwal' | 'pemeliharaan';

type AdminTariffRule = {id:string; facility_key:string; service:string; category:string; commercial:boolean|null; level:string|null; amount:number; unit:string; unit_label:string; version:string; time:string[]|null};
export const UnitPelaksanaView: React.FC = () => {
  const [tariffRules,setTariffRules] = useState<AdminTariffRule[]>([]);
  const [tariffBindings,setTariffBindings] = useState<Record<string,string[]>>({});
  const [bookingRule,setBookingRule] = useState('');
  const [bookingUnits,setBookingUnits] = useState(1);
  useEffect(() => {
    Promise.all([fetch(API_BASE_URL+'/public/tariffs').then(r=>r.json()),fetch(API_BASE_URL+'/public/sarana').then(r=>r.json())])
      .then(([catalog,facilities])=>{
        setTariffRules(catalog.data?.rules || []);
        setTariffBindings(Object.fromEntries((facilities.data || []).map((f:{id_sarana:string;tariff_binding?:{rule_ids:string[]}})=>[f.id_sarana,f.tariff_binding?.rule_ids || []])));
      }).catch(()=>{setTariffRules([]);setTariffBindings({});});
  },[]);

  const {
    saranaList,
    peminjamanList,
    pemeliharaanSaranaList,
    addSarana,
    updateSarana,
    deleteSarana,
    addPeminjaman,
    updatePeminjaman,
    verifikasiPeminjaman,
    verifikasiPembayaranPeminjaman,
    deletePeminjaman,
    addPemeliharaanSarana,
    updatePemeliharaanSarana,
    deletePemeliharaanSarana,
    checkJadwalBentrok
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<UnitPelaksanaSubTab>('sarana');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterSarana, setFilterSarana] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Modal States
  const [showModal, setShowModal] = useState<'sarana' | 'peminjaman' | 'pemeliharaan' | null>(null);
  const [bookingFeedback, setBookingFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  // Form State: Sarana Baru
  const [formSarana, setFormSarana] = useState({
    nama_fasilitas: '',
    tipe: 'Outdoor' as SaranaPrasarana['tipe'],
    lokasi: 'Kawasan Olahraga Bima, Kota Cirebon',
    kapasitas: 1000,
    kondisi: 'Baik' as SaranaPrasarana['kondisi'],
    status: 'Tersedia' as SaranaPrasarana['status'],
    tarif_per_jam: 50000,
    fasilitas_pendukung: 'Toilet, Ruang Ganti, Parkir Luas',
    penanggung_jawab: 'Koordinator Lapangan Unit Pelaksana',
    kontak_pj: '08122334455'
  });

  // Form State: Peminjaman
  const [formPeminjaman, setFormPeminjaman] = useState({
    id_sarana: saranaList[0]?.id_sarana || '',
    nama_sarana: saranaList[0]?.nama_fasilitas || '',
    nama_pemohon: '',
    instansi: '',
    no_kontak: '',
    tanggal: new Date().toISOString().split('T')[0],
    jam_mulai: '08:00',
    jam_selesai: '11:00',
    tujuan_penggunaan: '',
    jumlah_peserta: 30,
    status: 'Diajukan' as PeminjamanSarana['status'],
    biaya_sewa: 0
  });

  // Form State: Pemeliharaan
  const [formPemeliharaan, setFormPemeliharaan] = useState({
    id_sarana: saranaList[0]?.id_sarana || '',
    nama_sarana: saranaList[0]?.nama_fasilitas || '',
    jenis_perawatan: '',
    tanggal_lapor: new Date().toISOString().split('T')[0],
    tanggal_mulai: new Date().toISOString().split('T')[0],
    tanggal_selesai: '',
    biaya: 500000,
    pelaksana: 'Tim Teknisi Lapangan',
    status: 'Dilaporkan' as PemeliharaanSarana['status'],
    catatan: ''
  });

  // Metrics
  const totalSarana = saranaList.length;
  const saranaTersedia = saranaList.filter((s) => s.status === 'Tersedia').length;
  const saranaPemeliharaan = saranaList.filter((s) => s.status === 'Dalam Pemeliharaan').length;
  const peminjamanPending = peminjamanList.filter((p) => p.status === 'Diajukan').length;

  // Handle submit Peminjaman with instant clash detection
  const handlePeminjamanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingFeedback(null);

    const targetSarana = saranaList.find((s) => s.id_sarana === formPeminjaman.id_sarana);
    const saranaName = targetSarana ? targetSarana.nama_fasilitas : formPeminjaman.nama_sarana;

    const rule=tariffRules.find(r=>r.id===bookingRule && tariffBindings[formPeminjaman.id_sarana]?.includes(r.id));
    if(!rule){setBookingFeedback({type:'error',message:'Pilih aturan tarif terverifikasi. Tarif belum tersedia untuk fasilitas yang belum dipetakan.'});return;}
    const result = await addPeminjaman({
      ...formPeminjaman, nama_sarana: saranaName, tariff_rule_id: rule.id, tariff_version: rule.version,
      usage: {sessions:[{date:formPeminjaman.tanggal,start:formPeminjaman.jam_mulai,end:formPeminjaman.jam_selesai}],
        ...(rule.unit.startsWith('court_')?{courts:bookingUnits}:{}),
        ...(['person','person_day'].includes(rule.unit)?{ticket_people:bookingUnits}:{})}
    });

    if (!result.success) {
      setBookingFeedback({
        type: 'error',
        message: result.message
      });
      return;
    }

    setBookingFeedback({
      type: 'success',
      message: result.message
    });
    setTimeout(() => {
      setShowModal(null);
      setBookingFeedback(null);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-indigo-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5" />
                Sarana & Prasarana
              </span>
              <span className="text-xs text-slate-400">DISPORA Kota Cirebon</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Pusat Operasional Sarana & Prasarana Olahraga Terpadu
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Pengelolaan venue olahraga Kota Cirebon, sistem peminjaman anti-bentrok jadwal, monitoring ketersediaan venue, dan pemeliharaan sarana prasarana.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 backdrop-blur-sm">
            <div className="px-3 py-1.5">
              <span className="text-[11px] text-slate-400 block font-medium">Total Venue</span>
              <span className="text-lg font-bold text-indigo-400">{totalSarana}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Siap Pakai</span>
              <span className="text-lg font-bold text-emerald-400">{saranaTersedia}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Perawatan</span>
              <span className="text-lg font-bold text-amber-400">{saranaPemeliharaan}</span>
            </div>
            <div className="px-3 py-1.5 border-l border-slate-700/50">
              <span className="text-[11px] text-slate-400 block font-medium">Antrean Sewa</span>
              <span className="text-lg font-bold text-rose-400">{peminjamanPending}</span>
            </div>
          </div>
        </div>

        {/* 4 Main Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-unit-sarana"
            onClick={() => { setActiveSubTab('sarana'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeSubTab === 'sarana'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Building className="w-4 h-4" />
            1. Sarana & Prasarana Olahraga
          </button>

          <button
            id="tab-unit-peminjaman"
            onClick={() => { setActiveSubTab('peminjaman'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeSubTab === 'peminjaman'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Users className="w-4 h-4" />
            2. Peminjaman & Validasi Reservasi
          </button>

          <button
            id="tab-unit-jadwal"
            onClick={() => { setActiveSubTab('jadwal'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeSubTab === 'jadwal'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Calendar className="w-4 h-4" />
            3. Jadwal Penggunaan Venue
          </button>

          <button
            id="tab-unit-pemeliharaan"
            onClick={() => { setActiveSubTab('pemeliharaan'); setSearchKeyword(''); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeSubTab === 'pemeliharaan'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
            }`}
          >
            <Wrench className="w-4 h-4" />
            4. Pemeliharaan & Perawatan
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {activeSubTab === 'sarana' && <RecordCrudPanel title="Sarana dan Prasarana" records={saranaList} idKey="id_sarana" labelKey="nama_fasilitas"
        defaults={formSarana} fields={[
          { key: 'nama_fasilitas', label: 'Nama Fasilitas', required: true }, { key: 'tipe', label: 'Tipe', options: ['Outdoor','Indoor'].map(value => ({ value, label: value })) },
          { key: 'lokasi', label: 'Lokasi', required: true }, { key: 'kapasitas', label: 'Kapasitas', type: 'number', required: true },
          { key: 'kondisi', label: 'Kondisi', options: ['Baik','Cukup','Rusak Ringan','Rusak Berat'].map(value => ({ value, label: value })) },
          { key: 'status', label: 'Status', options: ['Tersedia','Digunakan','Dalam Pemeliharaan','Tidak Tersedia'].map(value => ({ value, label: value })) },
          { key: 'tarif_per_jam', label: 'Tarif lama (tidak dipakai untuk tagihan)', type: 'number' }, { key: 'fasilitas_pendukung', label: 'Fasilitas Pendukung' },
          { key: 'penanggung_jawab', label: 'Penanggung Jawab', required: true }, { key: 'kontak_pj', label: 'Kontak PJ' }
        ]} onAdd={draft => addSarana(draft as unknown as Parameters<typeof addSarana>[0])} onUpdate={(id,draft) => updateSarana(id, draft as Partial<SaranaPrasarana>)} onDelete={id => { if (peminjamanList.some(p => p.id_sarana === id) || pemeliharaanSaranaList.some(p => p.id_sarana === id)) { alert('Sarana memiliki riwayat peminjaman atau pemeliharaan. Hapus riwayat terkait terlebih dahulu.'); return; } deleteSarana(id); }} />}
      {activeSubTab === 'pemeliharaan' && <RecordCrudPanel title="Pemeliharaan Sarana" records={pemeliharaanSaranaList} idKey="id_pemeliharaan" labelKey="nama_sarana"
        defaults={{ id_sarana: saranaList[0]?.id_sarana || '', jenis_perawatan: '', tanggal_lapor: new Date().toISOString().slice(0,10), tanggal_mulai: new Date().toISOString().slice(0,10), tanggal_selesai: '', biaya: 0, pelaksana: '', status: 'Dilaporkan', catatan: '' }}
        fields={[
          { key: 'id_sarana', label: 'Sarana', required: true, options: saranaList.map(s => ({ value: s.id_sarana, label: s.nama_fasilitas })) },
          { key: 'jenis_perawatan', label: 'Jenis Perawatan', required: true }, { key: 'tanggal_lapor', label: 'Tanggal Lapor', type: 'date', required: true },
          { key: 'tanggal_mulai', label: 'Tanggal Mulai', type: 'date' }, { key: 'tanggal_selesai', label: 'Tanggal Selesai', type: 'date' },
          { key: 'biaya', label: 'Biaya', type: 'number' }, { key: 'pelaksana', label: 'Pelaksana' },
          { key: 'status', label: 'Status', options: ['Dilaporkan','Diproses','Selesai'].map(value => ({ value, label: value })) },
          { key: 'catatan', label: 'Catatan', type: 'textarea' }
        ]} onAdd={draft => { const s = saranaList.find(x => x.id_sarana === draft.id_sarana); addPemeliharaanSarana({ ...draft, nama_sarana: s?.nama_fasilitas || '' } as unknown as Parameters<typeof addPemeliharaanSarana>[0]); }} onUpdate={(id,draft) => { const s = saranaList.find(x => x.id_sarana === draft.id_sarana); updatePemeliharaanSarana(id, { ...draft, nama_sarana: s?.nama_fasilitas || '' } as Partial<PemeliharaanSarana>); }} onDelete={deletePemeliharaanSarana} />}

      {/* 1. SUB-TAB: SARANA & PRASARANA */}
      {/* ========================================================================= */}
      {activeSubTab === 'sarana' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2">
              <div className="relative w-72">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari fasilitas olahraga..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-tambah-sarana"
                onClick={() => setShowModal('sarana')}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                Daftarkan Fasilitas Baru
              </button>
            </div>
          </div>

          {/* Cards Grid Sarana */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {saranaList
              .filter((s) => s.nama_fasilitas.toLowerCase().includes(searchKeyword.toLowerCase()))
              .map((sarana) => (
                <div
                  key={sarana.id_sarana}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-indigo-300 transition-all flex flex-col justify-between"
                >
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-md uppercase tracking-wider">
                        {sarana.tipe}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                          sarana.status === 'Tersedia'
                            ? 'bg-emerald-100 text-emerald-800'
                            : sarana.status === 'Dalam Pemeliharaan'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {sarana.status === 'Tersedia' && <CheckCircle2 className="w-3 h-3" />}
                        {sarana.status === 'Dalam Pemeliharaan' && <AlertTriangle className="w-3 h-3" />}
                        {sarana.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">{sarana.nama_fasilitas}</h3>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {sarana.lokasi}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Kapasitas</span>
                        <span className="font-bold text-slate-800">{(sarana.kapasitas ?? 0).toLocaleString('id-ID')} Orang</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Tarif Resmi</span>
                        <span className="font-bold text-indigo-700">
                          {tariffBindings[sarana.id_sarana]?.length ? 'Menurut layanan / paket Perda' : 'Perlu verifikasi pengelola'}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">Fasilitas: </span>
                      {sarana.fasilitas_pendukung}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="text-[11px] text-slate-500">
                      PJ: <span className="font-medium text-slate-800">{sarana.penanggung_jawab}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setFormPeminjaman({
                            ...formPeminjaman,
                            id_sarana: sarana.id_sarana,
                            nama_sarana: sarana.nama_fasilitas
                          });
                          setShowModal('peminjaman');
                        }}
                        disabled={sarana.status === 'Dalam Pemeliharaan'}
                        className={`px-3 py-1 rounded-lg font-semibold text-xs transition-colors ${
                          sarana.status === 'Dalam Pemeliharaan'
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                        }`}
                      >
                        Pinjam Venue
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SUB-TAB: PEMINJAMAN & RESERVASI */}
      {/* ========================================================================= */}
      {activeSubTab === 'peminjaman' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari pemohon / venue..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
              >
                <option value="all">Semua Status Permohonan</option>
                <option value="Diajukan">Diajukan (Perlu Verifikasi)</option>
                <option value="Disetujui">Disetujui</option>
                <option value="Ditolak">Ditolak</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>

            <button
              id="btn-tambah-peminjaman"
              onClick={() => setShowModal('peminjaman')}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Pengajuan Peminjaman Baru
            </button>
          </div>

          {/* Table Peminjaman */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-800">Daftar Reservasi & Pengajuan Peminjaman Venue</h3>
              </div>
              <span className="text-xs text-slate-500">Total: {peminjamanList.length} berkas</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Fasilitas / Venue</th>
                    <th className="px-4 py-3">Pemohon & Lembaga</th>
                    <th className="px-4 py-3">Tanggal & Waktu</th>
                    <th className="px-4 py-3">Keperluan Kegiatan</th>
                    <th className="px-4 py-3">Biaya Retribusi</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Verifikasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {peminjamanList
                    .filter((p) => {
                      const matchSearch =
                        p.nama_pemohon.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                        p.nama_sarana.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                        p.instansi.toLowerCase().includes(searchKeyword.toLowerCase());
                      const matchStatus = filterStatus === 'all' || p.status === filterStatus;
                      return matchSearch && matchStatus;
                    })
                    .map((item) => (
                      <tr key={item.id_peminjaman} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{item.nama_sarana}</div>
                          <div className="text-[10px] font-mono text-indigo-600">{item.id_peminjaman}</div>
                          {item.sumber === 'SISAPOR' && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-100 text-sky-700 mt-1">
                              🌐 SISAPOR {item.sisapor_code ? `(${item.sisapor_code})` : ''}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-800">{item.nama_pemohon}</div>
                          <div className="text-[11px] text-slate-500">{item.instansi} ({item.no_kontak})</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-800">📅 {item.tanggal}</div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {item.jam_mulai} - {item.jam_selesai}
                          </div>
                        </td>
                        <td className="px-4 py-3 max-w-xs">
                          <div className="font-medium text-slate-900 truncate">{item.tujuan_penggunaan}</div>
                          <div className="text-[11px] text-slate-500">Estimasi: {item.jumlah_peserta} orang</div>
                        </td>
                        <td className="px-4 py-3 font-bold text-slate-800">
                          {item.tariff_snapshot?.status === 'validated' ? `Rp ${item.tariff_snapshot.total.toLocaleString('id-ID')} · ${item.tariff_snapshot.unit_label}` : 'Perlu verifikasi pengelola (riwayat lama)'}
                          <div className="text-[10px] font-medium text-slate-500 mt-1">
                            Pembayaran: {item.payment_status || '—'}
                          </div>
                          {Array.isArray(item.dokumen_pendukung) && item.dokumen_pendukung.length ? (
                            <button type="button" className="text-[10px] text-blue-600 underline" onClick={async () => {
                              try {
                                const supportingDocument = Array.isArray(item.dokumen_pendukung) ? item.dokumen_pendukung[0] : undefined;
                                const index = supportingDocument?.download_index ?? 0;
                                const response = await fetch(`${API_BASE_URL}/peminjaman/${item.id_peminjaman}/document/${index}`, {
                                  headers: { Authorization: `Bearer ${localStorage.getItem('simap_auth_token')}` },
                                });
                                if (!response.ok) throw new Error('Dokumen belum dapat diunduh.');
                                const url = URL.createObjectURL(await response.blob());
                                const link = document.createElement('a');
                                link.href = url;
                                link.download = supportingDocument?.name || `dokumen-${item.id_peminjaman}`;
                                link.click();
                                window.setTimeout(() => URL.revokeObjectURL(url), 60000);
                              } catch (error) { alert(error instanceof Error ? error.message : 'Gagal mengunduh dokumen.'); }
                            }}>Unduh dokumen</button>
                          ) : null}
                          {item.has_payment_proof && <button type="button" className="block text-xs text-blue-600 underline" onClick={async () => {
                            try {
                              const response = await fetch(`${API_BASE_URL}/peminjaman/${item.id_peminjaman}/payment-proof`, {
                                headers: { Authorization: `Bearer ${localStorage.getItem('simap_auth_token')}` },
                              });
                              if (!response.ok) throw new Error('Bukti pembayaran belum dapat dibuka.');
                              const url = URL.createObjectURL(await response.blob());
                              const link = document.createElement('a');
                              link.href = url; link.download = `bukti-pembayaran-${item.id_peminjaman}`; link.click();
                              window.setTimeout(() => URL.revokeObjectURL(url), 60000);
                            } catch (error) { alert(error instanceof Error ? error.message : 'Gagal membuka bukti.'); }
                          }}>Unduh bukti pembayaran</button>}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center w-fit gap-1 ${
                              item.status === 'Disetujui'
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.status === 'Diajukan'
                                ? 'bg-amber-100 text-amber-800'
                                : item.status === 'Ditolak'
                                ? 'bg-rose-100 text-rose-800'
                                : item.status === 'Selesai'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {item.status === 'Disetujui' && <Check className="w-3 h-3" />}
                            {item.status === 'Ditolak' && <X className="w-3 h-3" />}
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          {item.status === 'Diajukan' ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => verifikasiPeminjaman(item.id_peminjaman, 'Disetujui')}
                                disabled={item.payment_status !== 'VERIFIED'}
                                title={item.payment_status !== 'VERIFIED' ? 'Menunggu konfirmasi pembayaran otomatis dari gateway' : 'Setujui peminjaman'}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-semibold transition-colors"
                              >
                                Setujui
                              </button>
                              <button
                                onClick={() => {
                                  const reason = prompt('Masukkan alasan penolakan:');
                                  if (reason) {
                                    verifikasiPeminjaman(item.id_peminjaman, 'Ditolak', reason);
                                  }
                                }}
                                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[10px] font-semibold transition-colors"
                              >
                                Tolak
                              </button>
                            </div>
                          ) : item.status === 'Disetujui' ? (
                            <button
                              onClick={() => verifikasiPeminjaman(item.id_peminjaman, 'Selesai')}
                              className="px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded text-[10px] font-semibold transition-colors border border-blue-200"
                            >
                              Tandai Selesai
                            </button>
                          ) : (
                            <button
                              onClick={() => deletePeminjaman(item.id_peminjaman)}
                              className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SUB-TAB: JADWAL PENGGUNAAN VENUE */}
      {/* ========================================================================= */}
      {activeSubTab === 'jadwal' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  Kalender & Visualisasi Jadwal Penggunaan Sarana
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Slot waktu peminjaman aktif terverifikasi untuk memastikan tidak ada bentrok penggunaan venue.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={filterSarana}
                  onChange={(e) => setFilterSarana(e.target.value)}
                  className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                >
                  <option value="all">Semua Sarana & Fasilitas</option>
                  {saranaList.map((s) => (
                    <option key={s.id_sarana} value={s.id_sarana}>
                      {s.nama_fasilitas}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Timelines Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {peminjamanList
                .flatMap(p => p.tariff_snapshot?.sessions?.length ? p.tariff_snapshot.sessions.map((s,index) => ({...p,id_peminjaman:p.id_peminjaman+'-session-'+index,tanggal:s.date,jam_mulai:s.start,jam_selesai:s.end})) : [p])
                .filter((p) => filterSarana === 'all' || p.id_sarana === filterSarana)
                .filter((p) => ['Disetujui', 'Diajukan', 'Berlangsung'].includes(p.status))
                .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
                .map((booking) => (
                  <div
                    key={booking.id_peminjaman}
                    className="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 transition-all bg-slate-50/50 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded">
                        {booking.nama_sarana}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          booking.status === 'Disetujui'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{booking.tujuan_penggunaan}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">Oleh: {booking.nama_pemohon} ({booking.instansi})</p>
                    </div>

                    <div className="p-2.5 bg-white rounded-lg border border-slate-200/80 text-xs flex items-center justify-between">
                      <span className="font-semibold text-slate-700">📅 {booking.tanggal}</span>
                      <span className="font-mono text-indigo-700 font-bold">⏰ {booking.jam_mulai} - {booking.jam_selesai}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SUB-TAB: PEMELIHARAAN SARANA */}
      {/* ========================================================================= */}
      {activeSubTab === 'pemeliharaan' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-indigo-600" />
                Manajemen Servis & Pemeliharaan Sarana Olahraga
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pencatatan perbaikan berkala. Fasilitas yang dalam pemeliharaan otomatis dikunci dari pengajuan peminjaman.
              </p>
            </div>

            <button
              id="btn-tambah-pemeliharaan"
              onClick={() => setShowModal('pemeliharaan')}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Lapor Pemeliharaan Baru
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-100/75 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Fasilitas / Venue</th>
                    <th className="px-4 py-3">Uraian Perawatan & Kerusakan</th>
                    <th className="px-4 py-3">Tanggal Lapor & Mulai</th>
                    <th className="px-4 py-3">Pelaksana / Vendor</th>
                    <th className="px-4 py-3">Biaya Perbaikan</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {pemeliharaanSaranaList.map((item) => (
                    <tr key={item.id_pemeliharaan} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-bold text-slate-900">{item.nama_sarana}</td>
                      <td className="px-4 py-3 max-w-sm">
                        <div className="font-semibold text-slate-800">{item.jenis_perawatan || item.jenis_kerusakan || 'Pemeliharaan Fasilitas'}</div>
                        {item.catatan && <div className="text-[11px] text-slate-500 mt-0.5">{item.catatan}</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div>Mulai: {item.tanggal_mulai || item.tanggal_laporan || '-'}</div>
                        <div className="text-[11px] text-slate-500">Selesai: {item.tanggal_selesai || 'Sedang proses'}</div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800">{item.pelaksana || 'Petugas DISPORA'}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">Rp {(item.biaya ?? 0).toLocaleString('id-ID')}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            item.status === 'Selesai'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.status === 'Diproses'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {item.status !== 'Selesai' && (
                          <button
                            onClick={() =>
                              updatePemeliharaanSarana(item.id_pemeliharaan, {
                                status: 'Selesai',
                                tanggal_selesai: new Date().toISOString().split('T')[0]
                              })
                            }
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-semibold transition-colors"
                          >
                            Tandai Selesai
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL ENTRIES */}
      {/* ========================================================================= */}

      {/* Modal Pendaftaran Sarana Baru */}
      {showModal === 'sarana' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-sm font-bold text-slate-900">Registrasi Sarana Olahraga Baru</h3>
              <button onClick={() => setShowModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addSarana(formSarana);
                setShowModal(null);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nama Fasilitas / Venue *</label>
                <input
                  required
                  type="text"
                  placeholder="Contoh: Lapangan Futsal Bima"
                  value={formSarana.nama_fasilitas}
                  onChange={(e) => setFormSarana({ ...formSarana, nama_fasilitas: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tipe Venue</label>
                  <select
                    value={formSarana.tipe}
                    onChange={(e) => setFormSarana({ ...formSarana, tipe: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Outdoor">Outdoor</option>
                    <option value="Indoor">Indoor</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kapasitas (Orang)</label>
                  <input
                    type="number"
                    value={formSarana.kapasitas}
                    onChange={(e) => setFormSarana({ ...formSarana, kapasitas: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tarif lama (arsip; tidak dipakai untuk tagihan)</label>
                  <input
                    type="number"
                    value={formSarana.tarif_per_jam}
                    onChange={(e) => setFormSarana({ ...formSarana, tarif_per_jam: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kondisi Awal</label>
                  <select
                    value={formSarana.kondisi}
                    onChange={(e) => setFormSarana({ ...formSarana, kondisi: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Baik">Baik</option>
                    <option value="Rusak Ringan">Rusak Ringan</option>
                    <option value="Dalam Perbaikan">Dalam Perbaikan</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Lokasi Detail *</label>
                <input
                  required
                  type="text"
                  value={formSarana.lokasi}
                  onChange={(e) => setFormSarana({ ...formSarana, lokasi: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Fasilitas Pendukung</label>
                <input
                  type="text"
                  value={formSarana.fasilitas_pendukung}
                  onChange={(e) => setFormSarana({ ...formSarana, fasilitas_pendukung: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
                >
                  Simpan Sarana
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Pengajuan Peminjaman dengan Validasi Bentrok Langsung */}
      {showModal === 'peminjaman' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-sm font-bold text-slate-900">Pengajuan Peminjaman Venue</h3>
              <button onClick={() => setShowModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingFeedback && (
              <div
                className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                  bookingFeedback.type === 'error'
                    ? 'bg-rose-50 text-rose-800 border border-rose-200'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {bookingFeedback.type === 'error' ? (
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                )}
                <span>{bookingFeedback.message}</span>
              </div>
            )}

            <form onSubmit={handlePeminjamanSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Pilih Sarana / Fasilitas *</label>
                <select
                  required
                  value={formPeminjaman.id_sarana}
                  onChange={(e) => {
                    const sel = saranaList.find((s) => s.id_sarana === e.target.value);
                    setFormPeminjaman({
                      ...formPeminjaman,
                      id_sarana: e.target.value,
                      nama_sarana: sel ? sel.nama_fasilitas : '',
                      biaya_sewa: undefined
                    });
                  }}
                  className="w-full px-3 py-2 border rounded-lg font-medium"
                >
                  {saranaList.map((s) => (
                    <option key={s.id_sarana} value={s.id_sarana}>
                      {s.nama_fasilitas} ({s.status})
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs text-indigo-900">
                <label className="block">Aturan tarif Perda Kota Cirebon Nomor 9 Tahun 2025
                  <select required value={bookingRule} onChange={e=>setBookingRule(e.target.value)} className="w-full p-2 border rounded">
                    <option value="">Pilih layanan; ID yang belum dipetakan perlu verifikasi pengelola</option>
                    {tariffRules.filter(r=>tariffBindings[formPeminjaman.id_sarana]?.includes(r.id)).map(r=><option key={r.id} value={r.id}>{r.service} · {r.commercial===null?'':r.commercial?'Komersial':'Nonkomersial'} {r.level} {r.time?.join('–')} · Rp {r.amount.toLocaleString('id-ID')} / {r.unit_label}</option>)}
                  </select>
                </label>
                {['court_day','court_2h','person','person_day'].includes(tariffRules.find(r=>r.id===bookingRule)?.unit || '') && <label>Jumlah lapangan / orang yang dikenai tiket (terpisah dari peserta)<input type="number" min="1" step="1" value={bookingUnits} onChange={e=>setBookingUnits(Number(e.target.value))}/></label>}
                <p>Server menghitung ulang tarif sesuai sesi. Untuk beberapa sesi atau paket bulanan, gunakan formulir SISAPOR.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Nama Pemohon *</label>
                  <input
                    required
                    type="text"
                    placeholder="Nama penanggung jawab"
                    value={formPeminjaman.nama_pemohon}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, nama_pemohon: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Instansi / Klub *</label>
                  <input
                    required
                    type="text"
                    placeholder="Contoh: Pengcab PBVSI Cirebon"
                    value={formPeminjaman.instansi}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, instansi: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tanggal *</label>
                  <input
                    required
                    type="date"
                    value={formPeminjaman.tanggal}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, tanggal: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg font-medium"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jam Mulai *</label>
                  <input
                    required
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{2}:[0-9]{2}"
                    placeholder="08:00"
                    maxLength={5}
                    value={formPeminjaman.jam_mulai}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, jam_mulai: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jam Selesai *</label>
                  <input
                    required
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{2}:[0-9]{2}"
                    placeholder="11:00"
                    maxLength={5}
                    value={formPeminjaman.jam_selesai}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, jam_selesai: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tujuan Penggunaan Venue *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Deskripsi kegiatan atau event yang akan diadakan..."
                  value={formPeminjaman.tujuan_penggunaan}
                  onChange={(e) => setFormPeminjaman({ ...formPeminjaman, tujuan_penggunaan: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Estimasi Peserta</label>
                  <input
                    type="number"
                    value={formPeminjaman.jumlah_peserta}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, jumlah_peserta: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">No. WhatsApp Pemohon</label>
                  <input
                    type="text"
                    placeholder="08..."
                    value={formPeminjaman.no_kontak}
                    onChange={(e) => setFormPeminjaman({ ...formPeminjaman, no_kontak: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-xs"
                >
                  Ajukan Peminjaman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Lapor Pemeliharaan */}
      {showModal === 'pemeliharaan' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-sm font-bold text-slate-900">Lapor Pemeliharaan / Kerusakan Fasilitas</h3>
              <button onClick={() => setShowModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const sel = saranaList.find((s) => s.id_sarana === formPemeliharaan.id_sarana);
                addPemeliharaanSarana({
                  ...formPemeliharaan,
                  nama_sarana: sel ? sel.nama_fasilitas : formPemeliharaan.nama_sarana
                });
                setShowModal(null);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Pilih Venue / Sarana *</label>
                <select
                  required
                  value={formPemeliharaan.id_sarana}
                  onChange={(e) => {
                    const sel = saranaList.find((s) => s.id_sarana === e.target.value);
                    setFormPemeliharaan({
                      ...formPemeliharaan,
                      id_sarana: e.target.value,
                      nama_sarana: sel ? sel.nama_fasilitas : ''
                    });
                  }}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  {saranaList.map((s) => (
                    <option key={s.id_sarana} value={s.id_sarana}>
                      {s.nama_fasilitas}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Uraian Kerusakan / Jenis Perawatan *</label>
                <input
                  required
                  type="text"
                  placeholder="Contoh: Perbaikan pompa sirkulasi kolam utama"
                  value={formPemeliharaan.jenis_perawatan}
                  onChange={(e) => setFormPemeliharaan({ ...formPemeliharaan, jenis_perawatan: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tanggal Mulai Perbaikan</label>
                  <input
                    type="date"
                    value={formPemeliharaan.tanggal_mulai}
                    onChange={(e) => setFormPemeliharaan({ ...formPemeliharaan, tanggal_mulai: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Estimasi Biaya (Rp)</label>
                  <input
                    type="number"
                    value={formPemeliharaan.biaya}
                    onChange={(e) => setFormPemeliharaan({ ...formPemeliharaan, biaya: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Pelaksana / Teknisi</label>
                  <input
                    type="text"
                    value={formPemeliharaan.pelaksana}
                    onChange={(e) => setFormPemeliharaan({ ...formPemeliharaan, pelaksana: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Status Laporan</label>
                  <select
                    value={formPemeliharaan.status}
                    onChange={(e) => setFormPemeliharaan({ ...formPemeliharaan, status: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Dilaporkan">Dilaporkan (Kunci Sarana)</option>
                    <option value="Diproses">Diproses (Kunci Sarana)</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(null)}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-xs"
                >
                  Simpan Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
