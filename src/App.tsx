/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar, NavTab } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { SqlSchemaModal } from './components/common/SqlSchemaModal';
import { LoginView } from './components/auth/LoginView';
import { LoaderCircle } from 'lucide-react';
import logoDispora from '../assets/logo-dispora-kota-cirebon.png';

const ExecutiveDashboard = React.lazy(() => import('./components/dashboard/ExecutiveDashboard').then((module) => ({ default: module.ExecutiveDashboard })));
const DataPemudaList = React.lazy(() => import('./components/pemuda/DataPemudaList').then((module) => ({ default: module.DataPemudaList })));
const PemudaAktifView = React.lazy(() => import('./components/pemuda/PemudaAktifView').then((module) => ({ default: module.PemudaAktifView })));
const PemudaBerprestasiView = React.lazy(() => import('./components/pemuda/PemudaBerprestasiView').then((module) => ({ default: module.PemudaBerprestasiView })));
const DataKegiatanList = React.lazy(() => import('./components/kegiatan/DataKegiatanList').then((module) => ({ default: module.DataKegiatanList })));
const DataKeolahragaanList = React.lazy(() => import('./components/kegiatan/DataKeolahragaanList').then((module) => ({ default: module.DataKeolahragaanList })));
const MonevListView = React.lazy(() => import('./components/monev/MonevListView').then((module) => ({ default: module.MonevListView })));
const AnalisisPerkembanganView = React.lazy(() => import('./components/analisis/AnalisisPerkembanganView').then((module) => ({ default: module.AnalisisPerkembanganView })));
const PetaWilayahView = React.lazy(() => import('./components/wilayah/PetaWilayahView').then((module) => ({ default: module.PetaWilayahView })));
const LaporanCetakView = React.lazy(() => import('./components/laporan/LaporanCetakView').then((module) => ({ default: module.LaporanCetakView })));
const PengaturanSistemView = React.lazy(() => import('./components/pengaturan/PengaturanSistemView').then((module) => ({ default: module.PengaturanSistemView })));
const FormInputDataView = React.lazy(() => import('./components/input/FormInputDataView').then((module) => ({ default: module.FormInputDataView })));
const SekretariatView = React.lazy(() => import('./components/sekretariat/SekretariatView').then((module) => ({ default: module.SekretariatView })));
const KepegawaianView = React.lazy(() => import('./components/kepegawaian/KepegawaianView').then((module) => ({ default: module.KepegawaianView })));
const AsetBmdView = React.lazy(() => import('./components/bmd/AsetBmdView').then((module) => ({ default: module.AsetBmdView })));
const ProgramRenjaView = React.lazy(() => import('./components/program/ProgramRenjaView').then((module) => ({ default: module.ProgramRenjaView })));
const KeuanganDpaView = React.lazy(() => import('./components/keuangan/KeuanganDpaView').then((module) => ({ default: module.KeuanganDpaView })));
const UnitPelaksanaView = React.lazy(() => import('./components/unitpelaksana/UnitPelaksanaView').then((module) => ({ default: module.UnitPelaksanaView })));

const MainLayout: React.FC = () => {
  const { user } = useAuth();
  const { users, currentUser, switchUser } = useApp();
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSqlModalOpen, setIsSqlModalOpen] = useState(false);

  useEffect(() => {
    const matchingUser = users.find((item) => item.username === user?.username);
    if (matchingUser && matchingUser.id_admin !== currentUser.id_admin) {
      switchUser(matchingUser.id_admin);
    }
  }, [user?.username, users, currentUser.id_admin, switchUser]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <ExecutiveDashboard onNavigate={(tab) => setActiveTab(tab)} />;
      case 'input-data':
        return <FormInputDataView onNavigate={(tab) => setActiveTab(tab)} />;
      case 'sekretariat':
        return <SekretariatView />;
      case 'kepegawaian':
        return <KepegawaianView />;
      case 'bmd':
        return <AsetBmdView />;
      case 'program':
        return <ProgramRenjaView />;
      case 'keuangan':
        return <KeuanganDpaView />;
      case 'unit-pelaksana':
        return <UnitPelaksanaView />;
      case 'pemuda':
        return <DataPemudaList />;
      case 'pemuda-kegiatan':
        return <DataKegiatanList fixedBidang="Kepemudaan" onOpenInput={() => setActiveTab('input-data')} />;
      case 'pemuda-aktif':
        return <PemudaAktifView />;
      case 'prestasi':
        return <PemudaBerprestasiView />;
      case 'kegiatan':
        return <DataKegiatanList onOpenInput={() => setActiveTab('input-data')} />;
      case 'keolahragaan':
        return <DataKeolahragaanList />;
      case 'olahraga-kegiatan':
        return <DataKegiatanList fixedBidang="Keolahragaan" onOpenInput={() => setActiveTab('input-data')} />;
      case 'monev':
        return <MonevListView />;
      case 'analisis':
        return <AnalisisPerkembanganView />;
      case 'wilayah':
        return <PetaWilayahView />;
      case 'laporan':
        return <LaporanCetakView />;
      case 'pengaturan':
        return <PengaturanSistemView />;
      default:
        return <ExecutiveDashboard onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F1F5F9] overflow-hidden font-sans antialiased text-slate-800">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenSqlModal={() => setIsSqlModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onOpenSqlModal={() => setIsSqlModalOpen(true)}
          activeTab={activeTab}
        />

        {/* Scrollable Main View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Suspense fallback={<div className="flex min-h-48 items-center justify-center"><LoaderCircle className="h-7 w-7 animate-spin text-blue-600" /></div>}>
              {renderActiveView()}
            </Suspense>
          </div>
        </main>

        {/* Sleek Interface Footer */}
        <footer className="h-8 bg-white border-t border-slate-200 px-6 sm:px-8 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest shrink-0">
          <div>DISPORA KOTA CIREBON • SIMAP v1.2</div>
          <div className="hidden sm:flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Sistem Aktif
            </span>
            <span>Kota Cirebon Berprestasi</span>
          </div>
        </footer>
      </div>

      {/* SQL & Database Schema Documentation Modal */}
      <SqlSchemaModal
        isOpen={isSqlModalOpen}
        onClose={() => setIsSqlModalOpen(false)}
      />
    </div>
  );
};

const AuthenticatedApp: React.FC = () => {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mb-5 px-5 py-3">
            <img src={logoDispora} alt="Logo Dinas Pemuda dan Olahraga Kota Cirebon" className="h-20 w-48 object-contain" />
          </div>
          <LoaderCircle className="mx-auto h-8 w-8 animate-spin text-blue-400" />
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-slate-400">Memulihkan sesi SIMAP</p>
        </div>
      </div>
    );
  }

  if (!user) return <LoginView />;

  return (
    <AppProvider key={user.id}>
      <MainLayout />
    </AppProvider>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  );
}
