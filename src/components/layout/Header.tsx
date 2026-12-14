import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  ChevronDown,
  Search,
  Database,
  Menu,
  LogOut,
  Loader2
} from 'lucide-react';
import { NavTab } from './Sidebar';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  onToggleSidebar?: () => void;
  onOpenSqlModal?: () => void;
  searchTerm?: string;
  setSearchTerm?: (term: string) => void;
  activeTab?: NavTab;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  onOpenSqlModal,
  searchTerm = '',
  setSearchTerm,
  activeTab = 'dashboard'
}) => {
  const {
    currentUser,
    currentRole,
    activePeriode,
    setActivePeriode,
    availablePeriodes,
    databaseSyncStatus,
    databaseLastSyncedAt,
    databaseSyncMessage,
    retryDatabaseSync,
    resolveDatabaseConflict,
    downloadDatabaseDraft
  } = useApp();
  const { user: authenticatedUser, logout } = useAuth();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const databaseStatus = {
    loading: { label: 'Memuat database', color: 'bg-blue-500' },
    saving: { label: 'Menyimpan...', color: 'bg-amber-500' },
    synced: { label: 'Database tersinkron', color: 'bg-emerald-500' },
    readonly: { label: 'Database read-only', color: 'bg-indigo-500' },
    offline: { label: 'Database offline', color: 'bg-rose-500' },
    conflict: { label: 'Konflik perubahan', color: 'bg-amber-500' },
    invalid: { label: 'Data perlu diperbaiki', color: 'bg-rose-500' },
  }[databaseSyncStatus];

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setShowProfileMenu(false);
    try {
      await logout();
    } catch {
      // AuthContext tetap membersihkan sesi lokal jika backend tidak dapat dijangkau.
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Tab subtitle description
  const tabTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Sistem Monitoring & Analisis',
      subtitle: 'Dashboard Utama • Real-time Monitoring DISPORA'
    },
    'input-data': {
      title: 'Form Penginputan Data',
      subtitle: 'Modul Entri Data Resmi Kegiatan & Registrasi Pemuda DISPORA'
    },
    sekretariat: {
      title: 'Umum & Persuratan (Sekretariat)',
      subtitle: 'Pusat Tata Kelola Persuratan Kedinasan, Disposisi & Arsip DISPORA'
    },
    kepegawaian: {
      title: 'Manajemen Kepegawaian & ASN',
      subtitle: 'Database Pegawai, Cuti, KGB, Disiplin & Kinerja DISPORA'
    },
    bmd: {
      title: 'Aset & Barang Milik Daerah (BMD)',
      subtitle: 'Inventaris KIB, Mutasi, Pemeliharaan & Sensus Aset'
    },
    program: {
      title: 'Program Kerja & Renja TA 2026',
      subtitle: 'Target Kinerja, Capaian Sasaran & Indikator Kinerja Utama'
    },
    keuangan: {
      title: 'Pengelolaan Anggaran DPA & SP2D',
      subtitle: 'Rincian Belanja, Serapan Anggaran & Realisasi Keuangan'
    },
    'unit-pelaksana': {
      title: 'Sarana & Prasarana Olahraga',
      subtitle: 'Pemanfaatan Venue, Pemeliharaan & Pendapatan Retribusi'
    },
    pemuda: {
      title: 'Database Kepemudaan',
      subtitle: 'Data Terdata 5 Kecamatan Kota Cirebon'
    },
    'pemuda-kegiatan': {
      title: 'Kegiatan Pemuda',
      subtitle: 'Agenda dan partisipasi kegiatan bidang kepemudaan'
    },
    'pemuda-aktif': {
      title: 'Pemuda Aktif',
      subtitle: 'Monitoring Keaktifan Pemuda Terverifikasi'
    },
    prestasi: {
      title: 'Prestasi Pemuda & Atlet',
      subtitle: 'Rekam Jejak Kejuaraan & Penghargaan'
    },
    kegiatan: {
      title: 'Agenda & Kegiatan',
      subtitle: 'Manajemen Event & Partisipasi Pemuda'
    },
    keolahragaan: {
      title: 'Data Keolahragaan',
      subtitle: 'Cabor Unggulan, Atlet & Sarana Olahraga'
    },
    'olahraga-kegiatan': {
      title: 'Kegiatan Olahraga',
      subtitle: 'Agenda kejuaraan, pembinaan atlet, dan event olahraga'
    },
    monev: {
      title: 'Monitoring & Evaluasi',
      subtitle: 'Laporan Berkala Monev Lapangan Kecamatan'
    },
    analisis: {
      title: 'Modul Analisis Statistik',
      subtitle: 'Komparasi Pertumbuhan & Sintesis Kebijakan'
    },
    wilayah: {
      title: 'Analisis Spasial Wilayah',
      subtitle: 'Peta Sebaran & Statistik 5 Kecamatan Kota Cirebon'
    },
    laporan: {
      title: 'Laporan Statistik Resmi',
      subtitle: 'Generator Dokumen Eksekutif & Lembar Pengesahan'
    },
    pengaturan: {
      title: 'Pengaturan Sistem',
      subtitle: 'Parameter Threshold Analisis & Audit Trail'
    }
  };

  const currentInfo = tabTitles[activeTab] || tabTitles.dashboard;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      {['conflict', 'invalid', 'offline'].includes(databaseSyncStatus) && (
        <div role="alert" className="absolute top-full left-0 right-0 border-b border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 shadow-md">
          <p className="max-h-24 overflow-auto">{databaseSyncMessage}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <button className="underline font-semibold" onClick={downloadDatabaseDraft}>Unduh draft</button>
            {databaseSyncStatus !== 'conflict' && <button className="underline font-semibold" onClick={retryDatabaseSync}>Coba lagi</button>}
            {databaseSyncStatus === 'conflict' && <>
              <button className="underline font-semibold" onClick={() => {
                if (window.confirm('Gunakan draft saya untuk modul yang berkonflik? Perubahan server pada modul tersebut akan diganti. Unduh draft terlebih dahulu bila perlu.')) resolveDatabaseConflict('local');
              }}>Gunakan draft saya</button>
              <button className="underline font-semibold" onClick={() => {
                if (window.confirm('Muat versi server dan lepaskan seluruh perubahan lokal yang belum tersimpan? Unduh draft untuk menyimpan salinannya.')) resolveDatabaseConflict('server');
              }}>Gunakan versi server</button>
            </>}
          </div>
        </div>
      )}
      {/* Left: Hamburger & View Info */}
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800 leading-tight">
            {currentInfo.title}
          </h2>
          <p className="text-xs text-slate-500 hidden sm:block">
            {currentInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Center Search (Desktop) */}
      {setSearchTerm && (
        <div className="hidden md:flex items-center flex-1 max-w-xs mx-6">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari data kegiatan, pemuda, cabor..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Periode Badge & Selector */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-medium text-slate-600 border border-slate-200">
          <Calendar className="w-3.5 h-3.5 text-blue-600" />
          <span className="hidden md:inline text-slate-500">Periode:</span>
          <select
            value={activePeriode}
            onChange={(e) => setActivePeriode(e.target.value)}
            className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer pr-1"
          >
            {availablePeriodes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* User Profile / Role Badge Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 border border-slate-200 transition-colors text-left"
          >
            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold font-mono shadow-sm">
              {authenticatedUser?.username?.slice(0, 2).toUpperCase() || 'AD'}
            </div>
            <div className="hidden sm:block text-left">
              <span className="text-xs font-bold text-slate-800 block leading-none">
                {authenticatedUser?.name?.split(',')[0] || currentUser?.nama?.split(',')[0] || 'Pengguna'}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">
                {currentRole}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{authenticatedUser?.name}</p>
                <p className="text-[11px] text-slate-500">{authenticatedUser?.jabatan || authenticatedUser?.email}</p>
                <div className="mt-2 flex items-center gap-2 text-[10px] font-semibold text-slate-500" title={databaseLastSyncedAt ? `Sinkron terakhir: ${new Date(databaseLastSyncedAt).toLocaleString('id-ID')}` : databaseStatus.label}>
                  <span className={`h-2 w-2 rounded-full ${databaseStatus.color} ${databaseSyncStatus === 'saving' || databaseSyncStatus === 'loading' ? 'animate-pulse' : ''}`} />
                  {databaseStatus.label}
                </div>
              </div>

              <div className="py-1 text-xs">
                {onOpenSqlModal && (
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onOpenSqlModal();
                    }}
                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center space-x-2"
                  >
                    <Database className="w-4 h-4 text-blue-600" />
                    <span>Lihat Skema SQL Database</span>
                  </button>
                )}
                <button
                  type="button"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center space-x-2 disabled:opacity-60"
                >
                  {isLoggingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4 text-slate-500" />}
                  <span>{isLoggingOut ? 'Mengakhiri sesi...' : 'Keluar'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
