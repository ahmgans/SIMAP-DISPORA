import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Award,
  Users,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Calculator,
  Flame,
  PieChart as PieIcon,
  BarChart3,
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
  Legend,
  LineChart,
  Line,
  Cell
} from 'recharts';
import {
  hitungPersentaseKeaktifan,
  hitungPersentasePartisipasi,
  hitungPersentasePerubahan,
  generateAnalisisKesimpulan,
  klasifikasiNilai
} from '../../utils/calculations';

export const AnalisisPerkembanganView: React.FC = () => {
  const { monevList, kegiatanList, availablePeriodes, thresholds } = useApp();

  const [periodeAwal, setPeriodeAwal] = useState<string>(
    availablePeriodes[0] || '2024-S1'
  );
  const [periodeAkhir, setPeriodeAkhir] = useState<string>(
    availablePeriodes[availablePeriodes.length - 1] || '2025-S1'
  );

  const dataAwal = monevList.filter((m) => m.periode === periodeAwal);
  const dataAkhir = monevList.filter((m) => m.periode === periodeAkhir);

  // Aggregated Values
  const totalTerdataAwal = dataAwal.reduce((sum, m) => sum + m.jumlah_pemuda_terdata, 0);
  const totalAktifAwal = dataAwal.reduce((sum, m) => sum + m.jumlah_pemuda_aktif, 0);
  const totalPrestasiAwal = dataAwal.reduce((sum, m) => sum + m.jumlah_pemuda_berprestasi, 0);
  const pctKeaktifanAwal = hitungPersentaseKeaktifan(totalAktifAwal, totalTerdataAwal);

  const totalTerdataAkhir = dataAkhir.reduce((sum, m) => sum + m.jumlah_pemuda_terdata, 0);
  const totalAktifAkhir = dataAkhir.reduce((sum, m) => sum + m.jumlah_pemuda_aktif, 0);
  const totalPrestasiAkhir = dataAkhir.reduce((sum, m) => sum + m.jumlah_pemuda_berprestasi, 0);
  const pctKeaktifanAkhir = hitungPersentaseKeaktifan(totalAktifAkhir, totalTerdataAkhir);

  // Deltas
  const deltaAktif = hitungPersentasePerubahan(totalAktifAkhir, totalAktifAwal);
  const deltaPrestasi = hitungPersentasePerubahan(totalPrestasiAkhir, totalPrestasiAwal);
  const deltaKeaktifanPct = (pctKeaktifanAkhir - pctKeaktifanAwal).toFixed(2);

  // Comparison Bar Chart per Kecamatan
  const komparasiKecamatanData = dataAkhir.map((mAkhir) => {
    const mAwal = dataAwal.find((m) => m.kecamatan === mAkhir.kecamatan);
    const aktifAwal = mAwal ? mAwal.jumlah_pemuda_aktif : 0;
    const aktifAkhir = mAkhir.jumlah_pemuda_aktif;
    const delta = hitungPersentasePerubahan(aktifAkhir, aktifAwal);

    return {
      kecamatan: mAkhir.kecamatan,
      [`Aktif (${periodeAwal})`]: aktifAwal,
      [`Aktif (${periodeAkhir})`]: aktifAkhir,
      deltaPct: delta.persentase,
      deltaText: delta.formattedText,
      pctKeaktifanAkhir: mAkhir.tingkat_keaktifan_pct
    };
  });

  // Factual Narrative
  const factualAnalisis = generateAnalisisKesimpulan(
    periodeAwal,
    periodeAkhir,
    monevList,
    kegiatanList
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Title & Periode Selector Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
              Modul Analisis Statistik
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Analisis Komparasi Perkembangan Kepemudaan & Keolahragaan
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Komparasi deskriptif berdasarkan data yang tersedia; bukan pemeringkatan wilayah tanpa verifikasi kelengkapan data
          </p>
        </div>

        {/* Periode Comparator Picker */}
        <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 text-xs">
          <div className="flex items-center space-x-1.5 px-2">
            <span className="text-slate-500 font-medium">Periode Awal:</span>
            <select
              value={periodeAwal}
              onChange={(e) => setPeriodeAwal(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800 focus:outline-none"
            >
              {availablePeriodes.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center space-x-1.5 px-2">
            <span className="text-slate-500 font-medium">Periode Akhir:</span>
            <select
              value={periodeAkhir}
              onChange={(e) => setPeriodeAkhir(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800 focus:outline-none"
            >
              {availablePeriodes.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Delta Comparison Scorecards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Pemuda Aktif Growth */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Pertumbuhan Pemuda Aktif
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="text-2xl font-black text-slate-900">
              {(totalAktifAkhir || 0).toLocaleString('id-ID')}
              <span className="text-xs text-slate-400 ml-1 font-normal">jiwa</span>
            </div>
            <div
              className={`flex items-center text-xs font-bold px-2 py-1 rounded-full border ${
                deltaAktif.persentase && deltaAktif.persentase > 0
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : deltaAktif.persentase && deltaAktif.persentase < 0
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {deltaAktif.persentase && deltaAktif.persentase > 0 ? (
                <TrendingUp className="w-3.5 h-3.5 mr-1" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 mr-1" />
              )}
              <span>{deltaAktif.formattedText}</span>
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex justify-between border-t pt-2">
            <span>Baseline ({periodeAwal}): {(totalAktifAwal || 0).toLocaleString('id-ID')}</span>
            <span>Selisih: {totalAktifAkhir >= totalAktifAwal ? '+' : ''}{((totalAktifAkhir || 0) - (totalAktifAwal || 0)).toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* Tingkat Keaktifan Rata-Rata */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Rata-Rata Tingkat Keaktifan Kota
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="text-2xl font-black text-emerald-800">
              {pctKeaktifanAkhir}%
            </div>
            <div
              className={`text-xs font-bold px-2 py-1 rounded-full border ${
                parseFloat(deltaKeaktifanPct) >= 0
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}
            >
              {parseFloat(deltaKeaktifanPct) >= 0 ? `+${deltaKeaktifanPct}%` : `${deltaKeaktifanPct}%`} pts
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex justify-between border-t pt-2">
            <span>Sebelumnya: {pctKeaktifanAwal}%</span>
            <span className="font-semibold text-emerald-700">
              Status: {klasifikasiNilai(pctKeaktifanAkhir, thresholds.keaktifanTinggi, thresholds.keaktifanSedang).kategori}
            </span>
          </div>
        </div>

        {/* Capaian Prestasi */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Pertumbuhan Capaian Prestasi
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="text-2xl font-black text-amber-900">
              {totalPrestasiAkhir}
              <span className="text-xs text-slate-400 ml-1 font-normal">rekor</span>
            </div>
            <div
              className={`flex items-center text-xs font-bold px-2 py-1 rounded-full border ${
                deltaPrestasi.persentase && deltaPrestasi.persentase > 0
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              <Award className="w-3.5 h-3.5 mr-1 text-amber-600" />
              <span>{deltaPrestasi.formattedText}</span>
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex justify-between border-t pt-2">
            <span>Baseline: {totalPrestasiAwal} rekor</span>
            <span>Kenaikan: +{totalPrestasiAkhir - totalPrestasiAwal} prestasi</span>
          </div>
        </div>
      </div>

      {/* Narrative Synthesis & Key Questions Answered */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-200">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">
            Kesimpulan Analisis Perkembangan DISPORA (Sintesis Data Faktual)
          </h3>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-2">
          <p>{factualAnalisis.ringkasanEksekutif}</p>
          <p className="border-t border-slate-200 pt-2 text-slate-600">
            Catatan metodologis: tahun 2026 masih berjalan. Gunakan cakupan Januari sampai bulan terakhir data tersedia. Informasi Seleksi Pemuda Pelopor 2026 dapat diverifikasi melalui{' '}
            <a href="https://dispora.cirebonkota.go.id/tagar/Seleksi" target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline">
              halaman resmi Dispora
            </a>, tetapi halaman tersebut tidak menetapkan peringkat keaktifan kecamatan atau kelurahan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200">
            <div className="font-bold text-emerald-900 text-xs flex items-center space-x-1.5 mb-2">
              <Flame className="w-4 h-4 text-emerald-600" />
              <span>Nilai Tertinggi Tercatat</span>
            </div>
            <div className="text-base font-black text-emerald-950">{factualAnalisis.kecamatanTertinggi.nama}</div>
            <div className="text-[11px] text-emerald-800 mt-0.5">
              Tingkat Keaktifan: <strong>{factualAnalisis.kecamatanTertinggi.keaktifan}%</strong> (perbandingan data tersedia)
            </div>
          </div>

          <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200">
            <div className="font-bold text-amber-900 text-xs flex items-center space-x-1.5 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Wilayah Butuh Penguatan</span>
            </div>
            <div className="text-base font-black text-amber-950">{factualAnalisis.kecamatanTerendah.nama}</div>
            <div className="text-[11px] text-amber-800 mt-0.5">
              Tingkat Keaktifan: <strong>{factualAnalisis.kecamatanTerendah.keaktifan}%</strong> (perlu telaah data)
            </div>
          </div>

          <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200">
            <div className="font-bold text-blue-900 text-xs flex items-center space-x-1.5 mb-2">
              <PieIcon className="w-4 h-4 text-blue-600" />
              <span>Bidang Minat Terbanyak</span>
            </div>
            <div className="text-base font-black text-blue-950">{factualAnalisis.bidangTerbanyak}</div>
            <div className="text-[11px] text-blue-800 mt-0.5">
              Paling diminati pada kelompok usia 19-24 tahun
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              Grafik Perbandingan Keaktifan per Kecamatan ({periodeAwal} vs {periodeAkhir})
            </h3>
            <p className="text-[11px] text-slate-500">
              Visualisasi delta pertumbuhan jumlah pemuda aktif pada masing-masing kecamatan
            </p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={komparasiKecamatanData}>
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
              <Bar dataKey={`Aktif (${periodeAwal})`} fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey={`Aktif (${periodeAkhir})`} fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Analysis Table per Kecamatan */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            Matriks Komparasi Pertumbuhan 5 Kecamatan Kota Cirebon
          </span>
          <span className="text-[11px] text-slate-400">
            Formula Delta: ((Nilai Akhir - Nilai Awal) / Nilai Awal) × 100%
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Kecamatan</th>
                <th className="py-3 px-4 text-right">Aktif ({periodeAwal})</th>
                <th className="py-3 px-4 text-right">Aktif ({periodeAkhir})</th>
                <th className="py-3 px-4 text-right">Selisih Jiwa</th>
                <th className="py-3 px-4 text-right">Pertumbuhan (%)</th>
                <th className="py-3 px-4 text-right">Keaktifan Akhir</th>
                <th className="py-3 px-4 text-center">Status Klasifikasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {komparasiKecamatanData.map((k) => {
                const selisih = (k[`Aktif (${periodeAkhir})`] as number) - (k[`Aktif (${periodeAwal})`] as number);
                const klasifikasi = klasifikasiNilai(
                  k.pctKeaktifanAkhir,
                  thresholds.keaktifanTinggi,
                  thresholds.keaktifanSedang
                );

                return (
                  <tr key={k.kecamatan} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900 flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{k.kecamatan}</span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600 font-mono">
                      {((k[`Aktif (${periodeAwal})`] as number) || 0).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900 font-mono">
                      {((k[`Aktif (${periodeAkhir})`] as number) || 0).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-medium">
                      <span className={selisih >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                        {selisih >= 0 ? `+${(selisih || 0).toLocaleString('id-ID')}` : (selisih || 0).toLocaleString('id-ID')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold">
                      <span className={k.deltaPct && k.deltaPct >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                        {k.deltaText}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-800 font-mono">
                      {k.pctKeaktifanAkhir}%
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${klasifikasi.badgeClass}`}
                      >
                        {klasifikasi.kategori}
                      </span>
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
