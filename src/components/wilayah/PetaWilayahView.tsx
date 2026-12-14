import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Flame,
  Award,
  Users,
  CalendarDays,
  Dumbbell,
  CheckCircle2,
  Building2,
  Layers,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { KecamatanKotaCirebon } from '../../types';
import { DAFTAR_KECAMATAN, KELURAHAN_PER_KECAMATAN } from '../../data/referenceData';
import { klasifikasiNilai } from '../../utils/calculations';

// Kecamatan Metadata & Profiles
const KECAMATAN_INFO: Record<
  KecamatanKotaCirebon,
  {
    karakteristik: string;
    fokusUtama: string;
    fasilitasUnggulan: string;
    koordinatArea: string;
  }
> = {
  Kejaksan: {
    karakteristik: 'Kawasan pusat pemerintahan kota, perkantoran, dan alun-alun.',
    fokusUtama: 'Kepemimpinan pemuda, inovasi digital & kewirausahaan perkotaan.',
    fasilitasUnggulan: 'Alun-Alun Kejaksan, Balai Kota, Creative Hub.',
    koordinatArea: 'Utara - Tengah Kota'
  },
  Kesambi: {
    karakteristik: 'Kawasan sentra pendidikan, perguruan tinggi, dan kompleks olahraga utama.',
    fokusUtama: 'Prestasi keolahragaan cabor unggulan, atletik, dan kegiatan mahasiswa.',
    fasilitasUnggulan: 'Kompleks Stadion & Sport Hall Bima, GOR Utama.',
    koordinatArea: 'Barat Daya Kota'
  },
  Harjamukti: {
    karakteristik: 'Kecamatan dengan wilayah terluas dan populasi pemuda terbanyak di Kota Cirebon.',
    fokusUtama: 'Karang taruna terpadu, kewirausahaan UMKM pemuda, dan turnamen komunitas.',
    fasilitasUnggulan: 'Sentra Pemuda Harjamukti, Lapangan Komunitas.',
    koordinatArea: 'Selatan Kota'
  },
  Pekalipan: {
    karakteristik: 'Kawasan pusat perdagangan, perniagaan, dan kuliner legendaris.',
    fokusUtama: 'Ekonomi kreatif, startup kuliner muda, dan event pemuda perkotaan.',
    fasilitasUnggulan: 'Kawasan Niaga Jagasatru, Pasar Kanoman.',
    koordinatArea: 'Pusat Selatan'
  },
  Lemahwungkuk: {
    karakteristik: 'Kawasan pesisir maritim, pelabuhan, sejarah keraton, dan destinasi budaya.',
    fokusUtama: 'Pelestarian seni budaya tradisional, komunitas bahari, dan pariwisata pemuda.',
    fasilitasUnggulan: 'Kawasan Keraton Kasepuhan, Pelabuhan Cirebon, Pantai Kejawanan.',
    koordinatArea: 'Timur - Pesisir Laut Jawa'
  }
};

export const PetaWilayahView: React.FC = () => {
  const { monevList, kegiatanList, kegiatanOlahragaList, prestasiList, activePeriode, thresholds } = useApp();

  const [selectedKecamatan, setSelectedKecamatan] = useState<KecamatanKotaCirebon>('Kesambi');

  // Filter Data for active period and selected kecamatan
  const currentMonevList = monevList.filter((m) => m.periode === activePeriode);
  const selectedMonev = currentMonevList.find((m) => m.kecamatan === selectedKecamatan);

  const totalTerdata = selectedMonev ? selectedMonev.jumlah_pemuda_terdata : 0;
  const totalAktif = selectedMonev ? selectedMonev.jumlah_pemuda_aktif : 0;
  const pctKeaktifan = selectedMonev ? selectedMonev.tingkat_keaktifan_pct : 0;
  const klasifikasi = klasifikasiNilai(pctKeaktifan, thresholds.keaktifanTinggi, thresholds.keaktifanSedang);

  // Filter activities and achievements for this kecamatan
  const kegiatanKecamatan = kegiatanList.filter((k) => k.kecamatan === selectedKecamatan);
  const olahragaKecamatan = kegiatanOlahragaList.filter((k) => k.kecamatan === selectedKecamatan);
  const prestasiKecamatan = prestasiList.filter((p) => p.kecamatan === selectedKecamatan);

  const kelurahanList = KELURAHAN_PER_KECAMATAN[selectedKecamatan] || [];

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Peta Analisis Geografis
            </span>
            <span className="text-xs text-slate-400">Periode: {activePeriode}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Peta Sebaran & Statistik Wilayah 5 Kecamatan Kota Cirebon
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Analisis spasial indikator kepemudaan, keolahragaan, persebaran kelurahan, dan capaian prestasi lokal
          </p>
        </div>
      </div>

      {/* 5 District Visual Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {DAFTAR_KECAMATAN.map((kec) => {
          const monevKec = currentMonevList.find((m) => m.kecamatan === kec);
          const pct = monevKec ? monevKec.tingkat_keaktifan_pct : 0;
          const kClass = klasifikasiNilai(pct, thresholds.keaktifanTinggi, thresholds.keaktifanSedang);
          const isSelected = selectedKecamatan === kec;

          return (
            <button
              key={kec}
              onClick={() => setSelectedKecamatan(kec)}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-emerald-500'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300 shadow-2xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">{kec}</span>
                <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-bold border ${
                    isSelected ? 'bg-slate-800 text-emerald-400 border-slate-700' : kClass.badgeClass
                  }`}
                >
                  {pct}% Aktif
                </span>
              </div>
              <div className={`text-[11px] mt-2 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                {monevKec ? `${(monevKec.jumlah_pemuda_aktif ?? 0).toLocaleString('id-ID')} pemuda aktif` : '-'}
              </div>
              <div className="mt-2 text-[10px] flex items-center justify-between border-t border-slate-100/30 pt-1.5">
                <span className={isSelected ? 'text-slate-400' : 'text-slate-400'}>
                  {KECAMATAN_INFO[kec].koordinatArea}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail Showcase of Selected District */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* District Profile & Spatial Overview */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-black text-slate-900">
                Kecamatan {selectedKecamatan}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {KECAMATAN_INFO[selectedKecamatan].karakteristik}
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fokus Program:</span>
              <p className="font-semibold text-slate-800">{KECAMATAN_INFO[selectedKecamatan].fokusUtama}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fasilitas Utama:</span>
              <p className="font-semibold text-slate-800">{KECAMATAN_INFO[selectedKecamatan].fasilitasUnggulan}</p>
            </div>
          </div>

          {/* Kelurahan Pill List */}
          <div>
            <span className="text-[11px] font-bold text-slate-700 block mb-2">
              Daftar {kelurahanList.length} Kelurahan:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {kelurahanList.map((kel) => (
                <span
                  key={kel}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-medium border border-slate-200/60"
                >
                  Kel. {kel}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Statistical Metrics Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-xs font-semibold text-slate-500 uppercase">Pemuda Terdata</div>
              <div className="mt-2 text-2xl font-black text-slate-900">
                {(totalTerdata || 0).toLocaleString('id-ID')}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Populasi usia 16-30 tahun</div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-xs font-semibold text-emerald-700 uppercase">Pemuda Aktif</div>
              <div className="mt-2 text-2xl font-black text-emerald-800">
                {(totalAktif || 0).toLocaleString('id-ID')}
              </div>
              <div className="text-[11px] text-emerald-600 mt-1 font-semibold">
                {pctKeaktifan}% (Status {klasifikasi.kategori})
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-xs font-semibold text-amber-700 uppercase">Capaian Prestasi</div>
              <div className="mt-2 text-2xl font-black text-amber-900">
                {selectedMonev ? selectedMonev.jumlah_pemuda_berprestasi : 0}
              </div>
              <div className="text-[11px] text-amber-700 mt-1 font-medium">Rekor medali & kejuaraan</div>
            </div>
          </div>

          {/* Activity Logs in this District */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
            <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-3">
              Agenda & Event Terlaksana di Kec. {selectedKecamatan}
            </h3>

            {kegiatanKecamatan.length === 0 && olahragaKecamatan.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400">
                Belum ada kegiatan tercatat khusus di wilayah ini.
              </div>
            ) : (
              <div className="space-y-2.5 text-xs">
                {kegiatanKecamatan.map((k) => (
                  <div
                    key={k.id_kegiatan}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{k.nama_kegiatan}</div>
                      <div className="text-[11px] text-slate-500">
                        {k.lokasi} • {k.jumlah_peserta_pemuda} peserta pemuda • PJ: {k.penanggung_jawab}
                      </div>
                    </div>
                    <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-bold">
                      {k.bidang_utama}
                    </span>
                  </div>
                ))}

                {olahragaKecamatan.map((kor) => (
                  <div
                    key={kor.id_kegiatan_olahraga}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{kor.nama_kegiatan}</div>
                      <div className="text-[11px] text-slate-500">
                        Cabor {kor.cabor} • {kor.lokasi} • {kor.jumlah_atlet} atlet
                      </div>
                    </div>
                    <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-bold">
                      Keolahragaan
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Monev Findings & Recommendations */}
          {selectedMonev && (
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl shadow-sm">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                Catatan Monev Lapangan ({selectedMonev.periode})
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <strong className="text-slate-300">Temuan Lapangan:</strong>
                  <p className="text-slate-200 mt-0.5">{selectedMonev.temuan_lapangan}</p>
                </div>
                <div className="pt-2 border-t border-slate-700/60">
                  <strong className="text-emerald-300">Rekomendasi DISPORA:</strong>
                  <p className="text-emerald-100 mt-0.5">{selectedMonev.rekomendasi}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
