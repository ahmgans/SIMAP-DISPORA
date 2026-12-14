import React, { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import logoCirebon from '../../../assets/logo-mockup-cirebon.png';
import logoDispora from '../../../assets/logo-dispora-kota-cirebon.png';
import { useApp } from '../../context/AppContext';
import { exportToCSV } from '../../utils/exportUtils';
import { buildReportStatistics } from '../../utils/reportStatistics';

type JenisLaporan = 'eksekutif' | 'kepemudaan' | 'keolahragaan' | 'monev';

const JUDUL_LAPORAN: Record<JenisLaporan, string> = {
  eksekutif: 'Laporan Statistik dan Analisis Kepemudaan dan Keolahragaan',
  kepemudaan: 'Laporan Statistik Perkembangan Kepemudaan',
  keolahragaan: 'Laporan Statistik Kegiatan dan Prestasi Keolahragaan',
  monev: 'Laporan Hasil Monitoring dan Evaluasi Wilayah',
};

const formatAngka = (value: number) => value.toLocaleString('id-ID');

export const LaporanCetakView: React.FC = () => {
  const {
    activePeriode, setActivePeriode, availablePeriodes, monevList,
    pemudaList, kegiatanList, kegiatanOlahragaList, prestasiList, thresholds,
  } = useApp();
  const [jenisLaporan, setJenisLaporan] = useState<JenisLaporan>('eksekutif');
  const [nomorSurat, setNomorSurat] = useState('');
  const [namaPenandatangan, setNamaPenandatangan] = useState('');
  const [nipPenandatangan, setNipPenandatangan] = useState('');

  const statistik = buildReportStatistics({
    periode: activePeriode, availablePeriodes, monevList, pemudaList,
    kegiatanList, kegiatanOlahragaList, prestasiList, thresholds,
  });
  const tampilWilayah = jenisLaporan !== 'keolahragaan';
  const tampilKegiatan = jenisLaporan !== 'monev';
  const tampilPrestasi = jenisLaporan !== 'monev';
  const tanggalCetak = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleExportCSV = () => {
    exportToCSV(`Statistik_Wilayah_DISPORA_${activePeriode}`, statistik.wilayah.map((item) => ({
      Periode: activePeriode,
      Kecamatan: item.kecamatan,
      Pemuda_Terdata: item.terdata,
      Pemuda_Aktif: item.aktif,
      Keaktifan_Persen: item.keaktifan,
      Klasifikasi: item.klasifikasi,
      Pemuda_Berprestasi_Monev: item.prestasiMonev,
      Kegiatan_Terlaksana: item.kegiatan,
      Peserta_Pemuda: item.pesertaPemuda,
      Minat_Dominan: item.minat,
    })));
  };

  return (
    <div className="space-y-5 pb-16 laporan-root">
      <div className="print:hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Pelaporan Statistik</p>
            <h1 className="mt-1 text-xl font-bold text-slate-900">Laporan Resmi DISPORA Kota Cirebon</h1>
            <p className="mt-1 text-xs text-slate-500">Isi laporan dihitung dari data Monev, kegiatan, pemuda, dan prestasi yang tercatat di aplikasi.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={handleExportCSV} className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200">
              <Download className="h-4 w-4" /> Unduh CSV Wilayah
            </button>
            <button type="button" onClick={() => window.print()} className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800">
              <Printer className="h-4 w-4" /> Cetak / Simpan PDF
            </button>
          </div>
        </div>
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <label className="font-semibold text-slate-700">Periode
            <select value={activePeriode} onChange={(event) => setActivePeriode(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2">
              {availablePeriodes.map((periode) => <option key={periode} value={periode}>{periode}</option>)}
            </select>
          </label>
          <label className="font-semibold text-slate-700">Jenis Laporan
            <select value={jenisLaporan} onChange={(event) => setJenisLaporan(event.target.value as JenisLaporan)} className="mt-1 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2">
              {Object.entries(JUDUL_LAPORAN).map(([key, value]) => <option key={key} value={key}>{value}</option>)}
            </select>
          </label>
          <label className="font-semibold text-slate-700">Nomor Laporan
            <input value={nomorSurat} onChange={(event) => setNomorSurat(event.target.value)} placeholder="Isi nomor jika sudah ditetapkan" className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2" />
          </label>
          <label className="font-semibold text-slate-700">Nama Penandatangan
            <input value={namaPenandatangan} onChange={(event) => setNamaPenandatangan(event.target.value)} placeholder="Isi setelah disetujui" className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2" />
          </label>
          <label className="font-semibold text-slate-700">NIP Penandatangan
            <input value={nipPenandatangan} onChange={(event) => setNipPenandatangan(event.target.value)} placeholder="Opsional" className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2" />
          </label>
        </div>
      </div>

      <article className="laporan-sheet mx-auto max-w-[210mm] rounded-xl border border-slate-200 bg-white px-7 py-8 text-slate-900 shadow-sm sm:px-12 print:border-0 print:p-0 print:shadow-none">
        <div className="laporan-kop flex items-center gap-5 pb-3">
          <img src={logoCirebon} alt="Lambang Kota Cirebon" className="h-[70px] w-[70px] shrink-0 object-contain" />
          <div className="flex-1 text-center leading-tight">
            <p className="text-sm font-semibold tracking-wide">PEMERINTAH DAERAH KOTA CIREBON</p>
            <h2 className="mt-1 text-xl font-bold">DINAS PEMUDA DAN OLAHRAGA</h2>
            <p className="mt-1 text-[10px]">Jalan Yudhasari II, Kelurahan Sunyaragi, Kecamatan Kesambi, Kota Cirebon 45132</p>
            <p className="text-[10px]">Telepon (0231) 8858665</p>
            <p className="text-[10px]">Email dispora@cirebonkota.go.id · Website http://dispora.cirebonkota.go.id</p>
          </div>
          <img src={logoDispora} alt="Logo DISPORA Kota Cirebon" className="h-[70px] w-[110px] shrink-0 object-contain" />
        </div>
        <div className="border-t border-black pt-[2px]"><div className="border-t-[3px] border-black" /></div>

        <div className="mt-7 text-center">
          <h3 className="text-sm font-bold uppercase leading-6 underline underline-offset-4">{JUDUL_LAPORAN[jenisLaporan]}</h3>
          <p className="mt-2 text-xs">Periode {activePeriode} · Tahun {statistik.tahun}</p>
        </div>

        <div className="mt-5 grid grid-cols-[90px_1fr] gap-y-1 text-xs">
          <span>Nomor</span><span>: {nomorSurat.trim() || 'Belum ditetapkan'}</span>
          <span>Cakupan</span><span>: {statistik.jumlahWilayah} kecamatan dengan data Monev pada periode ini</span>
          <span>Sumber</span><span>: Data yang tercatat pada SIMAP DISPORA Kota Cirebon</span>
        </div>

        <section className="laporan-section mt-6 text-xs leading-relaxed">
          <h4 className="laporan-heading">I. RINGKASAN HASIL STATISTIK</h4>
          <p className="mt-2 text-justify">Pada periode {activePeriode}, data Monev mencatat {formatAngka(statistik.terdata)} pemuda terdata dan {formatAngka(statistik.aktif)} pemuda aktif. Tingkat keaktifan kota adalah {statistik.keaktifan}%. {statistik.perubahanAktif ? `Dibanding periode ${statistik.periodePembanding}, perubahan jumlah pemuda aktif sebesar ${statistik.perubahanAktif.formattedText}.` : 'Periode pembanding belum tersedia.'}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ['Pemuda terdata', formatAngka(statistik.terdata)],
              ['Pemuda aktif', formatAngka(statistik.aktif)],
              ['Keaktifan', `${statistik.keaktifan}%`],
              ['Kegiatan terlaksana', formatAngka(statistik.kegiatanTerlaksana)],
            ].map(([label, value]) => (
              <div key={label} className="border border-slate-300 p-2 text-center">
                <span className="block text-[10px] text-slate-600">{label}</span>
                <strong className="text-base">{value}</strong>
              </div>
            ))}
          </div>
        </section>

        {tampilWilayah && (
          <section className="laporan-section mt-6 text-xs leading-relaxed">
            <h4 className="laporan-heading">II. REKAPITULASI PER KECAMATAN</h4>
            <div className="mt-2 overflow-x-auto">
              <table className="laporan-table w-full border-collapse text-[10px]">
                <thead><tr>
                  <th>Kecamatan</th><th>Terdata</th><th>Aktif</th><th>Aktif (%)</th><th>Kategori</th><th>Prestasi Monev</th><th>Kegiatan</th><th>Peserta pemuda</th>
                </tr></thead>
                <tbody>
                  {statistik.wilayah.length ? statistik.wilayah.map((item) => (
                    <tr key={item.kecamatan}>
                      <td>{item.kecamatan}</td><td className="text-right">{formatAngka(item.terdata)}</td><td className="text-right">{formatAngka(item.aktif)}</td>
                      <td className="text-right">{item.terdata > 0 ? `${item.keaktifan}%` : '—'}</td><td>{item.klasifikasi}</td><td className="text-right">{formatAngka(item.prestasiMonev)}</td>
                      <td className="text-right">{item.kegiatan}</td><td className="text-right">{formatAngka(item.pesertaPemuda)}</td>
                    </tr>
                  )) : <tr><td colSpan={8} className="text-center">Belum ada data Monev untuk periode ini.</td></tr>}
                </tbody>
                <tfoot><tr className="font-bold">
                  <td>Total Kota</td><td className="text-right">{formatAngka(statistik.terdata)}</td><td className="text-right">{formatAngka(statistik.aktif)}</td>
                  <td className="text-right">{statistik.keaktifan}%</td><td>—</td><td className="text-right">{formatAngka(statistik.prestasiMonev)}</td>
                  <td className="text-right">{statistik.kegiatanTerlaksana}</td><td className="text-right">{formatAngka(statistik.pesertaPemuda)}</td>
                </tr></tfoot>
              </table>
            </div>
            <p className="mt-2 text-[10px] text-slate-600">Kategori keaktifan mengikuti batas pada Pengaturan Sistem. Kegiatan dan peserta memakai kegiatan berstatus terlaksana.</p>
          </section>
        )}

        {(tampilKegiatan || tampilPrestasi) && (
          <section className="laporan-section mt-6 text-xs leading-relaxed">
            <h4 className="laporan-heading">{tampilWilayah ? 'III.' : 'II.'} KEGIATAN, PARTISIPASI, DAN PRESTASI</h4>
            <table className="laporan-table mt-2 w-full border-collapse text-[11px]"><tbody>
              {tampilKegiatan && <>
                <tr><td>Kegiatan terdata pada semester ini</td><td className="text-right font-semibold">{formatAngka(statistik.kegiatanTerdata)}</td></tr>
                <tr><td>Kegiatan terlaksana (kepemudaan / keolahragaan)</td><td className="text-right font-semibold">{statistik.kegiatanTerlaksana} ({statistik.kegiatanPemuda} / {statistik.kegiatanOlahraga})</td></tr>
                <tr><td>Peserta pemuda dari seluruh peserta kegiatan terlaksana</td><td className="text-right font-semibold">{formatAngka(statistik.pesertaPemuda)} / {formatAngka(statistik.pesertaTotal)} ({statistik.partisipasi}%)</td></tr>
                <tr><td>Registrasi pemuda baru pada semester ini</td><td className="text-right font-semibold">{formatAngka(statistik.registrasiPemuda)}</td></tr>
              </>}
              {tampilPrestasi && <>
                <tr><td>Pemuda berprestasi menurut rekap Monev</td><td className="text-right font-semibold">{formatAngka(statistik.prestasiMonev)}</td></tr>
                <tr><td>Catatan prestasi tahunan (termasuk olahraga)</td><td className="text-right font-semibold">{statistik.prestasiTercatat} ({statistik.prestasiOlahraga} olahraga)</td></tr>
              </>}
            </tbody></table>
          </section>
        )}

        <section className="laporan-section mt-6 text-xs leading-relaxed">
          <h4 className="laporan-heading">{tampilWilayah ? (tampilKegiatan || tampilPrestasi ? 'IV.' : 'III.') : 'III.'} ANALISIS DAN ARAH TINDAK LANJUT</h4>
          <p className="mt-2 font-semibold">Temuan berdasarkan data:</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5">{statistik.temuan.map((item) => <li key={item}>{item}</li>)}</ol>
          <p className="mt-3 font-semibold">Rekomendasi untuk ditelaah:</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5">{statistik.rekomendasi.map((item) => <li key={item}>{item}</li>)}</ol>
        </section>

        <section className="laporan-section mt-6 border-t border-slate-300 pt-3 text-[10px] leading-relaxed text-slate-700">
          <strong>Catatan cakupan data.</strong> {statistik.catatanCakupan}
        </section>

        <div className="laporan-tanda-tangan mt-10 flex justify-end text-xs">
          <div className="w-64 text-center">
            <p>Cirebon, {tanggalCetak}</p>
            <p className="mt-1">Kepala Dinas Pemuda dan Olahraga</p>
            <div className="h-16" />
            <p className="font-bold underline">{namaPenandatangan.trim() || '(Nama pejabat penandatangan)'}</p>
            {nipPenandatangan.trim() && <p>NIP. {nipPenandatangan}</p>}
          </div>
        </div>
        <p className="mt-10 border-t border-slate-300 pt-2 text-center text-[9px] text-slate-600">Laporan disusun otomatis dari data SIMAP pada {tanggalCetak}. Pengesahan dilakukan terpisah oleh pejabat berwenang.</p>
      </article>
    </div>
  );
};
