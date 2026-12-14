import { Kegiatan, KegiatanOlahraga, MonevRecord, Pemuda, Prestasi, WilayahThresholdConfig } from '../types';
import { DAFTAR_KECAMATAN } from '../data/referenceData';
import { hitungPersentaseKeaktifan, hitungPersentasePartisipasi, hitungPersentasePerubahan, klasifikasiNilai } from './calculations';

export interface ReportAreaRow {
  kecamatan: string;
  terdata: number;
  aktif: number;
  keaktifan: number;
  klasifikasi: string;
  prestasiMonev: number;
  kegiatan: number;
  pesertaPemuda: number;
  minat: string;
}

export interface ReportStatistics {
  periode: string;
  periodePembanding: string | null;
  tahun: number;
  jumlahWilayah: number;
  terdata: number;
  aktif: number;
  keaktifan: number;
  prestasiMonev: number;
  registrasiPemuda: number;
  kegiatanTerdata: number;
  kegiatanTerlaksana: number;
  kegiatanPemuda: number;
  kegiatanOlahraga: number;
  pesertaTotal: number;
  pesertaPemuda: number;
  partisipasi: number;
  prestasiTercatat: number;
  prestasiOlahraga: number;
  perubahanAktif: ReturnType<typeof hitungPersentasePerubahan> | null;
  wilayah: ReportAreaRow[];
  temuan: string[];
  rekomendasi: string[];
  catatanCakupan: string;
}

export function buildReportStatistics(input: {
  periode: string;
  availablePeriodes: string[];
  monevList: MonevRecord[];
  kegiatanList: Kegiatan[];
  kegiatanOlahragaList: KegiatanOlahraga[];
  pemudaList: Pemuda[];
  prestasiList: Prestasi[];
  thresholds: WilayahThresholdConfig;
}): ReportStatistics {
  const { periode, availablePeriodes, monevList, kegiatanList, kegiatanOlahragaList, pemudaList, prestasiList, thresholds } = input;
  const match = /^(\d{4})-S([12])$/.exec(periode);
  const tahun = match ? Number(match[1]) : new Date().getFullYear();
  const semester = match ? Number(match[2]) : 1;
  const awal = `${tahun}-${semester === 1 ? '01' : '07'}-01`;
  const akhir = `${tahun}-${semester === 1 ? '06' : '12'}-31`;
  const dalamPeriode = (tanggal?: string) => Boolean(tanggal && tanggal.slice(0, 10) >= awal && tanggal.slice(0, 10) <= akhir);

  const monev = monevList.filter((item) => item.periode === periode);
  const kegiatan = kegiatanList.filter((item) => dalamPeriode(item.tanggal_mulai));
  const olahraga = kegiatanOlahragaList.filter((item) => dalamPeriode(item.tanggal));
  const terlaksanaKegiatan = kegiatan.filter((item) => item.status_kegiatan === 'Terlaksana');
  const terlaksanaOlahraga = olahraga.filter((item) => item.status === 'Terlaksana');
  const registrasi = pemudaList.filter((item) => dalamPeriode(item.created_at));
  const prestasi = prestasiList.filter((item) => item.tahun === tahun);

  const terdata = monev.reduce((sum, item) => sum + item.jumlah_pemuda_terdata, 0);
  const aktif = monev.reduce((sum, item) => sum + item.jumlah_pemuda_aktif, 0);
  const prestasiMonev = monev.reduce((sum, item) => sum + item.jumlah_pemuda_berprestasi, 0);
  const pesertaTotal = [...terlaksanaKegiatan, ...terlaksanaOlahraga].reduce((sum, item) => sum + item.jumlah_peserta, 0);
  const pesertaPemuda = [...terlaksanaKegiatan, ...terlaksanaOlahraga].reduce((sum, item) => sum + item.jumlah_peserta_pemuda, 0);
  const keaktifan = hitungPersentaseKeaktifan(aktif, terdata);
  const partisipasi = hitungPersentasePartisipasi(pesertaPemuda, pesertaTotal);

  const prior = availablePeriodes.filter((value) => value < periode).sort().at(-1) || null;
  const aktifSebelumnya = prior
    ? monevList.filter((item) => item.periode === prior).reduce((sum, item) => sum + item.jumlah_pemuda_aktif, 0)
    : 0;
  const perubahanAktif = prior ? hitungPersentasePerubahan(aktif, aktifSebelumnya) : null;

  const wilayah = Array.from(new Set([...DAFTAR_KECAMATAN, ...monev.map((item) => item.kecamatan)])).sort().map((kecamatan) => {
    const records = monev.filter((item) => item.kecamatan === kecamatan);
    const areaTerdata = records.reduce((sum, item) => sum + item.jumlah_pemuda_terdata, 0);
    const areaAktif = records.reduce((sum, item) => sum + item.jumlah_pemuda_aktif, 0);
    const keaktifanArea = hitungPersentaseKeaktifan(areaAktif, areaTerdata);
    const areaKegiatan = [...terlaksanaKegiatan, ...terlaksanaOlahraga].filter((item) => item.kecamatan === kecamatan);
    return {
      kecamatan,
      terdata: areaTerdata,
      aktif: areaAktif,
      keaktifan: keaktifanArea,
      klasifikasi: areaTerdata > 0
        ? klasifikasiNilai(keaktifanArea, thresholds.keaktifanTinggi, thresholds.keaktifanSedang).kategori
        : 'Data belum ada',
      prestasiMonev: records.reduce((sum, item) => sum + item.jumlah_pemuda_berprestasi, 0),
      kegiatan: areaKegiatan.length,
      pesertaPemuda: areaKegiatan.reduce((sum, item) => sum + item.jumlah_peserta_pemuda, 0),
      minat: records[0]?.bidang_minat_dominan || '—',
    };
  });

  const wilayahDenganData = wilayah.filter((item) => item.terdata > 0);
  const tertinggi = [...wilayahDenganData].sort((a, b) => b.keaktifan - a.keaktifan)[0];
  const terendah = [...wilayahDenganData].sort((a, b) => a.keaktifan - b.keaktifan)[0];
  const temuan = monev.length ? [
    `Dari ${terdata.toLocaleString('id-ID')} pemuda terdata, ${aktif.toLocaleString('id-ID')} tercatat aktif (${keaktifan}%).`,
    perubahanAktif
      ? `Jumlah pemuda aktif dibanding ${prior}: ${perubahanAktif.formattedText}; selisih ${perubahanAktif.perubahanAbsolut.toLocaleString('id-ID')} orang.`
      : 'Belum ada periode pembanding untuk perubahan jumlah pemuda aktif.',
    `Terdapat ${terlaksanaKegiatan.length + terlaksanaOlahraga.length} kegiatan terlaksana pada ${periode}; ${pesertaPemuda.toLocaleString('id-ID')} dari ${pesertaTotal.toLocaleString('id-ID')} peserta tercatat sebagai pemuda (${partisipasi}%).`,
    tertinggi && terendah
      ? `Perbandingan deskriptif pada data tersedia menunjukkan nilai tertinggi di ${tertinggi.kecamatan} (${tertinggi.keaktifan}%) dan terendah di ${terendah.kecamatan} (${terendah.keaktifan}%). Hasil ini belum dapat disebut peringkat wilayah paling aktif tanpa kelengkapan data pembanding.`
      : 'Belum tersedia rekapitulasi wilayah.',
    `Data Monev mencatat ${prestasiMonev.toLocaleString('id-ID')} pemuda berprestasi; modul prestasi memuat ${prestasi.length} catatan untuk tahun ${tahun}.`,
  ] : ['Belum ada data Monev untuk periode yang dipilih. Angka pada modul kegiatan dan prestasi ditampilkan sesuai cakupan tanggalnya.'];

  const rekomendasi = monev.length ? [
    'Gunakan perbedaan antarwilayah sebagai bahan penelaahan awal, bukan penetapan wilayah prioritas tanpa verifikasi lapangan.',
    pesertaTotal > 0
      ? `Lengkapi rekap peserta unik, organisasi aktif, dan kegiatan terlaksana sebelum menarik kesimpulan keaktifan wilayah (${partisipasi}% peserta pemuda pada data kegiatan yang tersedia).`
      : 'Lengkapi data peserta kegiatan terlaksana agar rasio partisipasi dapat dihitung.',
    'Untuk data 2026, nyatakan cakupan sebagai Januari sampai bulan terakhir data tersedia karena tahun berjalan belum lengkap.',
  ] : ['Lengkapi data Monev periode ini sebelum menetapkan kesimpulan atau rekomendasi kebijakan.'];

  return {
    periode, periodePembanding: prior, tahun, jumlahWilayah: wilayahDenganData.length, terdata, aktif, keaktifan,
    prestasiMonev, registrasiPemuda: registrasi.length,
    kegiatanTerdata: kegiatan.length + olahraga.length,
    kegiatanTerlaksana: terlaksanaKegiatan.length + terlaksanaOlahraga.length,
    kegiatanPemuda: terlaksanaKegiatan.length,
    kegiatanOlahraga: terlaksanaOlahraga.length,
    pesertaTotal, pesertaPemuda, partisipasi,
    prestasiTercatat: prestasi.length,
    prestasiOlahraga: prestasi.filter((item) => item.bidang === 'Olahraga').length,
    perubahanAktif, wilayah, temuan, rekomendasi,
    catatanCakupan: `Monev dan registrasi menggunakan periode ${periode}; kegiatan dihitung berdasarkan tanggal pada semester tersebut dan hanya kegiatan terlaksana masuk ke jumlah peserta. Catatan prestasi menggunakan tahun ${tahun}. Jumlah peserta dapat memuat orang yang sama pada beberapa kegiatan.`,
  };
}
