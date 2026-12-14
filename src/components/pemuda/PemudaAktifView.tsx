import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Flame,
  TrendingUp,
  TrendingDown,
  MapPin,
  Users,
  Activity,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  hitungPersentaseKeaktifan,
  hitungPersentasePerubahan,
  klasifikasiNilai
} from '../../utils/calculations';

export const PemudaAktifView: React.FC = () => {
  const { monevList, activePeriode, setActivePeriode, availablePeriodes, thresholds } = useApp();

  const currentMonev = monevList.filter((m) => m.periode === activePeriode);

  // Previous period for delta calculation
  const currentIdx = availablePeriodes.indexOf(activePeriode);
  const prevPeriode = currentIdx > 0 ? availablePeriodes[currentIdx - 1] : null;
  const prevMonev = prevPeriode ? monevList.filter((m) => m.periode === prevPeriode) : [];

  const totalTerdata = currentMonev.reduce((sum, m) => sum + m.jumlah_pemuda_terdata, 0);
  const totalAktif = currentMonev.reduce((sum, m) => sum + m.jumlah_pemuda_aktif, 0);
  const avgKeaktifan = hitungPersentaseKeaktifan(totalAktif, totalTerdata);

  const prevTotalAktif = prevMonev.reduce((sum, m) => sum + m.jumlah_pemuda_aktif, 0);
  const deltaAktif = prevPeriode
    ? hitungPersentasePerubahan(totalAktif, prevTotalAktif)
    : null;

  const chartData = currentMonev.map((m) => {
    const prevItem = prevMonev.find((pm) => pm.kecamatan === m.kecamatan);
    return {
      kecamatan: m.kecamatan,
      [`Aktif (${activePeriode})`]: m.jumlah_pemuda_aktif,
      ...(prevPeriode ? { [`Aktif (${prevPeriode})`]: prevItem ? prevItem.jumlah_pemuda_aktif : 0 } : {}),
      'Persentase Keaktifan (%)': m.tingkat_keaktifan_pct
    };
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Statistik Keaktifan
            </span>
            <span className="text-xs text-slate-400">Periode: {activePeriode}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Analisis & Rekapitulasi Pemuda Aktif Kota Cirebon
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Komparasi tingkat keaktifan, rasio keterlibatan pemuda, dan dinamika keaktifan antar kecamatan
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500 font-medium">Pilih Periode:</span>
            <select
              value={activePeriode}
              onChange={(e) => setActivePeriode(e.target.value)}
              className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              {availablePeriodes.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-500 uppercase">Total Pemuda Aktif</div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-emerald-800">
              {(totalAktif || 0).toLocaleString('id-ID')}
            </span>
            <span className="text-xs text-slate-500">Jiwa</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-600">
            Dari total {(totalTerdata || 0).toLocaleString('id-ID')} pemuda terdata
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-500 uppercase">Rata-Rata Keaktifan Kota</div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900">{avgKeaktifan}%</span>
            <span className="text-xs font-semibold text-emerald-600">
              ({klasifikasiNilai(avgKeaktifan, thresholds.keaktifanTinggi, thresholds.keaktifanSedang).kategori})
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Rumus: (Total Aktif / Total Terdata) × 100%
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-500 uppercase">Perubahan vs Periode Sebelumnya</div>
          <div className="mt-2 flex items-baseline space-x-2">
            {deltaAktif ? (
              <span className={`text-2xl font-black ${deltaAktif.persentase && deltaAktif.persentase >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {deltaAktif.formattedText}
              </span>
            ) : (
              <span className="text-xl font-bold text-slate-400">Baseline Awal</span>
            )}
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            {prevPeriode ? `Dibandingkan periode ${prevPeriode}` : 'Periode pencatatan awal'}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              Grafik Komparasi Pemuda Aktif per Kecamatan
            </h3>
            <p className="text-[11px] text-slate-500">
              Evaluasi perbandingan jumlah pemuda aktif pada 5 kecamatan
            </p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="kecamatan" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '11px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              {prevPeriode && (
                <Bar dataKey={`Aktif (${prevPeriode})`} fill="#94a3b8" radius={[4, 4, 0, 0]} />
              )}
              <Bar dataKey={`Aktif (${activePeriode})`} fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            Tabel Rekapitulasi Keaktifan Wilayah ({activePeriode})
          </span>
          <span className="text-[11px] text-slate-400">
            Formula: (Jumlah Pemuda Aktif / Pemuda Terdata) × 100
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Kecamatan</th>
                <th className="py-3 px-4 text-right">Pemuda Terdata</th>
                <th className="py-3 px-4 text-right">Pemuda Aktif</th>
                <th className="py-3 px-4 text-right">Persentase Keaktifan</th>
                <th className="py-3 px-4 text-center">Klasifikasi</th>
                <th className="py-3 px-4">Minat Terbanyak</th>
                <th className="py-3 px-4 text-right">Perubahan vs Periode Lalu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentMonev.map((m) => {
                const prevItem = prevMonev.find((pm) => pm.kecamatan === m.kecamatan);
                const deltaKec = prevItem
                  ? hitungPersentasePerubahan(m.jumlah_pemuda_aktif, prevItem.jumlah_pemuda_aktif)
                  : null;
                const klasifikasi = klasifikasiNilai(
                  m.tingkat_keaktifan_pct,
                  thresholds.keaktifanTinggi,
                  thresholds.keaktifanSedang
                );

                return (
                  <tr key={m.id_monev} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900 flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{m.kecamatan}</span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600 font-mono">
                      {(m.jumlah_pemuda_terdata ?? 0).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-900 font-mono">
                      {(m.jumlah_pemuda_aktif ?? 0).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-700 font-mono">
                      {m.tingkat_keaktifan_pct}%
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${klasifikasi.badgeClass}`}
                      >
                        {klasifikasi.kategori}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700">{m.bidang_minat_dominan}</td>
                    <td className="py-3 px-4 text-right font-mono font-medium">
                      {deltaKec ? (
                        <span
                          className={
                            deltaKec.persentase && deltaKec.persentase > 0
                              ? 'text-emerald-700'
                              : deltaKec.persentase && deltaKec.persentase < 0
                              ? 'text-rose-700'
                              : 'text-slate-500'
                          }
                        >
                          {deltaKec.formattedText}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
