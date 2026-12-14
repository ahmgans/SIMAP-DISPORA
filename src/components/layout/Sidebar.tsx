import React, { useEffect, useState } from 'react';
import {
  Archive,
  Building2,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Database,
  FilePlus,
  FileText,
  LayoutDashboard,
  LineChart,
  Mail,
  MapPin,
  Package,
  Settings,
  Target,
  Trophy,
  Users,
  Users2,
  Wallet,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import logoDispora from '../../../assets/logo-dispora-kota-cirebon.png';

export type NavTab =
  | 'dashboard'
  | 'input-data'
  | 'sekretariat'
  | 'kepegawaian'
  | 'bmd'
  | 'program'
  | 'keuangan'
  | 'unit-pelaksana'
  | 'pemuda'
  | 'pemuda-kegiatan'
  | 'pemuda-aktif'
  | 'prestasi'
  | 'kegiatan'
  | 'keolahragaan'
  | 'olahraga-kegiatan'
  | 'monev'
  | 'analisis'
  | 'wilayah'
  | 'laporan'
  | 'pengaturan';

interface SidebarProps {
  activeTab?: NavTab;
  currentTab?: NavTab;
  setActiveTab?: (tab: NavTab) => void;
  onSelectTab?: (tab: NavTab) => void;
  isOpen?: boolean;
  isOpenMobile?: boolean;
  onClose?: () => void;
  onCloseMobile?: () => void;
  onOpenSqlModal?: () => void;
}

interface MenuItemProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: React.ReactNode;
  onClick: () => void;
}

interface MenuSectionProps {
  title: string;
  icon: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const MenuItem: React.FC<MenuItemProps> = ({ id, label, icon, active = false, badge, onClick }) => (
  <button
    id={id}
    type="button"
    onClick={onClick}
    className={`flex w-full items-center gap-3 py-2.5 pl-10 pr-5 text-left text-sm transition-all ${
      active
        ? 'border-r-4 border-blue-500 bg-blue-600/15 font-semibold text-blue-400'
        : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
    }`}
  >
    <span className="shrink-0">{icon}</span>
    <span className="min-w-0 flex-1 truncate">{label}</span>
    {badge !== undefined && (
      <span className="shrink-0 rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
        {badge}
      </span>
    )}
  </button>
);

const MenuSection: React.FC<MenuSectionProps> = ({ title, icon, open, onToggle, children }) => (
  <div className="mb-2">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full items-center justify-between px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 transition-colors hover:bg-slate-800/40 hover:text-white"
    >
      <span className="flex items-center gap-2.5">
        {icon}
        {title}
      </span>
      {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
    </button>
    {open && <div className="space-y-0.5">{children}</div>}
  </div>
);

const sectionByTab: Record<NavTab, string> = {
  dashboard: 'dashboard',
  'input-data': 'kegiatan',
  kegiatan: 'kegiatan',
  monev: 'kegiatan',
  pemuda: 'pemuda',
  'pemuda-kegiatan': 'pemuda',
  'pemuda-aktif': 'pemuda',
  prestasi: 'pemuda',
  keolahragaan: 'olahraga',
  'olahraga-kegiatan': 'olahraga',
  sekretariat: 'sekretariat',
  kepegawaian: 'sekretariat',
  bmd: 'sekretariat',
  program: 'sekretariat',
  keuangan: 'sekretariat',
  'unit-pelaksana': 'upt',
  analisis: 'rekapitulasi',
  wilayah: 'rekapitulasi',
  laporan: 'rekapitulasi',
  pengaturan: 'rekapitulasi'
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  currentTab,
  setActiveTab,
  onSelectTab,
  isOpen,
  isOpenMobile,
  onClose,
  onCloseMobile,
  onOpenSqlModal
}) => {
  const {
    currentRole,
    currentUser,
    pemudaList,
    kegiatanList,
    suratMasukList,
    saranaList,
    pegawaiList,
    bmdList,
    programList,
    anggaranList
  } = useApp();

  const selectedTab = activeTab || currentTab || 'dashboard';
  const isVisible = isOpen ?? isOpenMobile ?? false;
  const [openSection, setOpenSection] = useState<string | null>(() => sectionByTab[selectedTab]);

  const totalAnggaran = anggaranList.reduce((total, item) => total + (item.pagu || 0), 0);
  const totalRealisasi = anggaranList.reduce((total, item) => total + (item.realisasi || 0), 0);
  const persentaseSerapan = totalAnggaran > 0 ? Math.round((totalRealisasi / totalAnggaran) * 100) : 0;

  const closeMobile = () => {
    onClose?.();
    onCloseMobile?.();
  };

  const navigate = (tab: NavTab) => {
    setActiveTab?.(tab);
    onSelectTab?.(tab);
    closeMobile();
  };

  const toggleSection = (section: string) => {
    setOpenSection((current) => (current === section ? null : section));
  };

  useEffect(() => {
    const section = sectionByTab[selectedTab];
    if (section !== 'dashboard') setOpenSection(section);
  }, [selectedTab]);

  return (
    <>
      {isVisible && (
        <button
          type="button"
          aria-label="Tutup menu navigasi"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col overflow-hidden border-r border-slate-800 bg-[#0F172A] transition-transform duration-300 lg:static lg:translate-x-0 ${
          isVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="relative border-b border-slate-800 px-4 py-4">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={closeMobile}
            className="absolute right-4 top-5 rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="px-3 py-2">
            <img
              src={logoDispora}
              alt="Logo Dinas Pemuda dan Olahraga Kota Cirebon"
              className="h-16 w-full object-contain"
            />
          </div>
          <div className="mt-3 flex items-center justify-between px-1">
            <h1 className="text-lg font-bold tracking-tight text-blue-400">SIMAP</h1>
            <span className="rounded border border-blue-500/30 bg-blue-500/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blue-300">
              Kota Cirebon
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3">
          <div className="mb-3">
            <MenuItem
              id="nav-btn-dashboard"
              label="Dashboard"
              icon={<LayoutDashboard className="h-4 w-4" />}
              active={selectedTab === 'dashboard'}
              onClick={() => navigate('dashboard')}
            />
          </div>

          <MenuSection
            title="Kegiatan"
            icon={<CalendarDays className="h-4 w-4" />}
            open={openSection === 'kegiatan'}
            onToggle={() => toggleSection('kegiatan')}
          >
            <MenuItem id="nav-btn-kegiatan" label="Semua Kegiatan" icon={<CalendarDays className="h-4 w-4" />} badge={kegiatanList.length} active={selectedTab === 'kegiatan'} onClick={() => navigate('kegiatan')} />
            <MenuItem id="nav-btn-input-data" label="Input Kegiatan" icon={<FilePlus className="h-4 w-4" />} active={selectedTab === 'input-data'} onClick={() => navigate('input-data')} />
          </MenuSection>

          <MenuSection
            title="Bidang Kepemudaan"
            icon={<Users className="h-4 w-4" />}
            open={openSection === 'pemuda'}
            onToggle={() => toggleSection('pemuda')}
          >
            <MenuItem id="nav-btn-pemuda" label="Informasi Pemuda" icon={<Users className="h-4 w-4" />} badge={pemudaList.length} active={selectedTab === 'pemuda'} onClick={() => navigate('pemuda')} />
            <MenuItem id="nav-btn-pemuda-kegiatan" label="Kegiatan Pemuda" icon={<CalendarCheck className="h-4 w-4" />} active={selectedTab === 'pemuda-kegiatan'} onClick={() => navigate('pemuda-kegiatan')} />
          </MenuSection>

          <MenuSection
            title="Bidang Keolahragaan"
            icon={<Trophy className="h-4 w-4" />}
            open={openSection === 'olahraga'}
            onToggle={() => toggleSection('olahraga')}
          >
            <MenuItem id="nav-btn-keolahragaan" label="Informasi Olahraga" icon={<Trophy className="h-4 w-4" />} active={selectedTab === 'keolahragaan'} onClick={() => navigate('keolahragaan')} />
            <MenuItem id="nav-btn-kegiatan-olahraga" label="Kegiatan Olahraga" icon={<CalendarCheck className="h-4 w-4" />} active={selectedTab === 'olahraga-kegiatan'} onClick={() => navigate('olahraga-kegiatan')} />
          </MenuSection>

          <MenuSection
            title="Sekretariat"
            icon={<Mail className="h-4 w-4" />}
            open={openSection === 'sekretariat'}
            onToggle={() => toggleSection('sekretariat')}
          >
            <MenuItem id="nav-btn-sekretariat" label="Umum & Persuratan" icon={<Mail className="h-4 w-4" />} badge={suratMasukList.length} active={selectedTab === 'sekretariat'} onClick={() => navigate('sekretariat')} />
            <MenuItem id="nav-btn-kepegawaian" label="Kepegawaian" icon={<Users2 className="h-4 w-4" />} badge={pegawaiList.length} active={selectedTab === 'kepegawaian'} onClick={() => navigate('kepegawaian')} />
            <MenuItem id="nav-btn-bmd" label="Aset BMD" icon={<Package className="h-4 w-4" />} badge={bmdList.length} active={selectedTab === 'bmd'} onClick={() => navigate('bmd')} />
            <MenuItem id="nav-btn-program" label="Program & Renja" icon={<Target className="h-4 w-4" />} badge={programList.length} active={selectedTab === 'program'} onClick={() => navigate('program')} />
            <MenuItem id="nav-btn-keuangan" label="Keuangan & DPA" icon={<Wallet className="h-4 w-4" />} badge={`${persentaseSerapan}%`} active={selectedTab === 'keuangan'} onClick={() => navigate('keuangan')} />
          </MenuSection>

          <MenuSection
            title="Sarana & Prasarana"
            icon={<Building2 className="h-4 w-4" />}
            open={openSection === 'upt'}
            onToggle={() => toggleSection('upt')}
          >
            <MenuItem id="nav-btn-unit-pelaksana" label="Fasilitas Olahraga" icon={<Building2 className="h-4 w-4" />} badge={saranaList.length} active={selectedTab === 'unit-pelaksana'} onClick={() => navigate('unit-pelaksana')} />
          </MenuSection>

          <MenuSection
            title="Rekapitulasi"
            icon={<ClipboardList className="h-4 w-4" />}
            open={openSection === 'rekapitulasi'}
            onToggle={() => toggleSection('rekapitulasi')}
          >
            <MenuItem id="nav-btn-analisis" label="Analisis Statistik" icon={<LineChart className="h-4 w-4" />} active={selectedTab === 'analisis'} onClick={() => navigate('analisis')} />
            <MenuItem id="nav-btn-wilayah" label="Analisis Wilayah" icon={<MapPin className="h-4 w-4" />} active={selectedTab === 'wilayah'} onClick={() => navigate('wilayah')} />
            <MenuItem id="nav-btn-laporan" label="Laporan & Rekap" icon={<FileText className="h-4 w-4" />} active={selectedTab === 'laporan'} onClick={() => navigate('laporan')} />
            <MenuItem id="nav-btn-pengaturan" label="Pengaturan & Akses" icon={<Settings className="h-4 w-4" />} active={selectedTab === 'pengaturan'} onClick={() => navigate('pengaturan')} />
          </MenuSection>
        </nav>

        <div className="border-t border-slate-800 bg-slate-950/50 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-300">{currentUser?.nama || 'Administrator'}</p>
              <p className="mt-1 truncate text-[10px] uppercase tracking-wider text-slate-500">
                {currentRole === 'admin' ? 'Administrator' : 'Pimpinan · Read Only'}
              </p>
            </div>
            {onOpenSqlModal && (
              <button
                type="button"
                onClick={onOpenSqlModal}
                title="Skema Database SQL"
                aria-label="Buka skema database SQL"
                className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-blue-400"
              >
                <Database className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-slate-800 pt-3 text-[10px] uppercase tracking-wider text-slate-600">
            <Archive className="h-3.5 w-3.5" />
            DISPORA Kota Cirebon
          </div>
        </div>
      </aside>
    </>
  );
};
