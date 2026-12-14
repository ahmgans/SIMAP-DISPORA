import React from 'react';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  MapPin,
  Trophy,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavTab } from '../layout/Sidebar';

interface ExecutiveDashboardProps {
  onNavigate: (tab: NavTab) => void;
}

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, iconBg, iconColor }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-3xl font-bold text-slate-800">{value}</p>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}>
        {icon}
      </div>
    </div>
  </div>
);

const formatTanggal = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({ onNavigate }) => {
  const { kegiatanList, dokumentasiList, laporanList, saranaList, pemudaList, suratMasukList } = useApp();

  const totalKegiatan = kegiatanList.length;
  const kegiatanBerlangsung = kegiatanList.filter((item) => item.status_kegiatan === 'Sedang Berjalan').length;
  const kegiatanMendatang = kegiatanList.filter((item) => item.status_kegiatan === 'Direncanakan').length;
  const kegiatanSelesai = kegiatanList.filter((item) => item.status_kegiatan === 'Terlaksana').length;

  const agendaAktif = kegiatanList
    .filter((item) => ['Direncanakan', 'Sedang Berjalan'].includes(item.status_kegiatan))
    .sort((a, b) => a.tanggal_mulai.localeCompare(b.tanggal_mulai));

  // Dataset lama bisa saja belum memiliki agenda aktif. Tetap tampilkan empat agenda
  // terbaru agar kartu ringkasan tidak kosong, tanpa mengubah data sumber.
  const agendaTerdekat = (agendaAktif.length > 0
    ? agendaAktif
    : [...kegiatanList].sort((a, b) => b.tanggal_mulai.localeCompare(a.tanggal_mulai)))
    .slice(0, 4);

  const unitDefinitions = [
    {
      label: 'Bidang Kepemudaan',
      icon: <Users className="h-4 w-4" />,
      matches: (bidang?: string) => bidang === 'Bidang Kepemudaan'
    },
    {
      label: 'Bidang Keolahragaan',
      icon: <Trophy className="h-4 w-4" />,
      matches: (bidang?: string) => bidang === 'Bidang Keolahragaan'
    },
    {
      label: 'Sekretariat',
      icon: <FileText className="h-4 w-4" />,
      matches: (bidang?: string) => bidang === 'Sekretariat' || bidang === 'Sekretariatan'
    },
    {
      label: 'Sarana & Prasarana',
      icon: <Building2 className="h-4 w-4" />,
      matches: (bidang?: string) => bidang === 'Unit Pelaksana'
    }
  ];

  const kegiatanPerUnit = unitDefinitions.map((unit) => ({
    ...unit,
    value: kegiatanList.filter((item) => {
      if (unit.matches(item.bidang_induk)) return true;
      if (!item.bidang_induk && unit.label === 'Bidang Kepemudaan') return item.bidang_utama === 'Kepemudaan';
      if (!item.bidang_induk && unit.label === 'Bidang Keolahragaan') return item.bidang_utama === 'Keolahragaan';
      return false;
    }).length
  }));
  const nilaiUnitTertinggi = Math.max(...kegiatanPerUnit.map((item) => item.value), 1);

  return (
    <div className="space-y-6 pb-12">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Sistem Informasi DISPORA
            </div>
            <h1 className="mt-4 text-3xl font-bold text-slate-800">Dashboard SIMAP DISPORA</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
              Pusat monitoring kegiatan, data bidang, administrasi, fasilitas UPT, dan rekapitulasi informasi DISPORA Kota Cirebon.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('kegiatan')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <CalendarDays className="h-4 w-4" />
              Lihat Kegiatan
            </button>
            <button
              type="button"
              onClick={() => onNavigate('laporan')}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <FileText className="h-4 w-4" />
              Rekapitulasi
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Kegiatan" value={totalKegiatan} subtitle="Kegiatan terdaftar" icon={<CalendarDays className="h-5 w-5" />} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <StatCard title="Sedang Berlangsung" value={kegiatanBerlangsung} subtitle="Kegiatan aktif saat ini" icon={<Clock3 className="h-5 w-5" />} iconBg="bg-amber-50" iconColor="text-amber-600" />
        <StatCard title="Kegiatan Mendatang" value={kegiatanMendatang} subtitle="Agenda yang direncanakan" icon={<CalendarDays className="h-5 w-5" />} iconBg="bg-violet-50" iconColor="text-violet-600" />
        <StatCard title="Kegiatan Selesai" value={kegiatanSelesai} subtitle="Telah dilaksanakan" icon={<CheckCircle2 className="h-5 w-5" />} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Kegiatan Terdekat</h2>
              <p className="mt-1 text-xs text-slate-400">Agenda kegiatan yang akan berlangsung</p>
            </div>
            <button type="button" onClick={() => onNavigate('kegiatan')} className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">
              Lihat semua
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {agendaTerdekat.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {agendaTerdekat.map((item) => {
                const bidang = item.bidang_induk || (item.bidang_utama === 'Kepemudaan' ? 'Bidang Kepemudaan' : 'Bidang Keolahragaan');
                const isPlanned = item.status_kegiatan === 'Direncanakan';
                const isRunning = item.status_kegiatan === 'Sedang Berjalan';

                return (
                  <div key={item.id_kegiatan} className="px-6 py-4 transition-colors hover:bg-slate-50">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                      <div className="w-full shrink-0 md:w-28">
                        <div className="text-sm font-bold text-slate-800">{formatTanggal(item.tanggal_mulai)}</div>
                        <div className="mt-1 text-xs text-slate-400">
                          {item.tanggal_selesai !== item.tanggal_mulai ? `s.d. ${formatTanggal(item.tanggal_selesai)}` : 'Sepanjang hari'}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-slate-700" title={item.nama_kegiatan}>{item.nama_kegiatan}</h3>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" />{bidang}</span>
                          <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{item.lokasi}</span>
                        </div>
                      </div>
                      <span className={`inline-flex w-fit items-center justify-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${isRunning ? 'bg-amber-50 text-amber-700' : isPlanned ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-700'}`}>
                        {isPlanned ? 'Mendatang' : item.status_kegiatan}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-6 py-12 text-center text-sm text-slate-400">Belum ada kegiatan yang terdaftar.</div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-800">Kegiatan per Unit</h2>
            <p className="mt-1 text-xs text-slate-400">Distribusi kegiatan setiap bagian</p>
          </div>
          <div className="space-y-5 p-6">
            {kegiatanPerUnit.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-600"><span className="text-blue-600">{item.icon}</span>{item.label}</div>
                  <span className="text-sm font-bold text-slate-800">{item.value}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${(item.value / nilaiUnitTertinggi) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { label: 'Bidang Kepemudaan', detail: `${pemudaList.length} data pemuda`, tab: 'pemuda' as NavTab, icon: <Users className="h-5 w-5" />, color: 'blue' },
          { label: 'Bidang Keolahragaan', detail: `${kegiatanList.filter((item) => item.bidang_induk === 'Bidang Keolahragaan' || item.bidang_utama === 'Keolahragaan').length} kegiatan olahraga`, tab: 'keolahragaan' as NavTab, icon: <Trophy className="h-5 w-5" />, color: 'amber' },
          { label: 'Sekretariat', detail: `${suratMasukList.length} surat masuk`, tab: 'sekretariat' as NavTab, icon: <Mail className="h-5 w-5" />, color: 'violet' },
          { label: 'Sarana & Prasarana', detail: `${saranaList.length} fasilitas tercatat`, tab: 'unit-pelaksana' as NavTab, icon: <Building2 className="h-5 w-5" />, color: 'emerald' },
          { label: 'Rekapitulasi', detail: `${laporanList.length} laporan tersedia`, tab: 'laporan' as NavTab, icon: <FileText className="h-5 w-5" />, color: 'rose' }
        ].map((item) => {
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600',
            amber: 'bg-amber-50 text-amber-600',
            violet: 'bg-violet-50 text-violet-600',
            emerald: 'bg-emerald-50 text-emerald-600',
            rose: 'bg-rose-50 text-rose-600'
          }[item.color];

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colorClasses}`}>{item.icon}</div>
              <p className="mt-4 text-sm font-semibold text-slate-700">{item.label}</p>
              <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors group-hover:text-blue-600">
                Buka menu <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </section>
    </div>
  );
};
