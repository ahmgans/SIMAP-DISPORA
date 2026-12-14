import { MonevRecord, WilayahThresholdConfig, KecamatanKotaCirebon, Kegiatan } from '../types';

/**
 * Menghitung persentase keaktifan pemuda
 * Rumus: (Jumlah Pemuda Aktif / Jumlah Pemuda Terdata) * 100
 */
export function hitungPersentaseKeaktifan(pemudaAktif: number, pemudaTerdata: number): number {
  if (!pemudaTerdata || pemudaTerdata <= 0) return 0;
  return Number(((pemudaAktif / pemudaTerdata) * 100).toFixed(2));
}

/**
 * Menghitung persentase partisipasi pemuda dalam kegiatan
 * Rumus: (Jumlah Peserta Pemuda / Total Peserta) * 100
 */
export function hitungPersentasePartisipasi(pesertaPemuda: number, totalPeserta: number): number {
  if (!totalPeserta || totalPeserta <= 0) return 0;
  return Number(((pesertaPemuda / totalPeserta) * 100).toFixed(2));
}

/**
 * Menghitung persentase perubahan antar periode
 * Rumus: ((Nilai Sekarang - Nilai Sebelumnya) / Nilai Sebelumnya) * 100
 * Jika nilai sebelumnya 0, kembalikan null / penanganan khusus tanpa crash
 */
export function hitungPersentasePerubahan(
  nilaiSekarang: number,
  nilaiSebelumnya: number
): {
  perubahanAbsolut: number;
  persentase: number | null;
  status: 'Meningkat' | 'Menurun' | 'Stabil' | 'Data Baru';
  formattedText: string;
} {
  const perubahanAbsolut = nilaiSekarang - nilaiSebelumnya;

  if (nilaiSebelumnya === 0) {
    if (nilaiSekarang === 0) {
      return {
        perubahanAbsolut: 0,
        persentase: 0,
        status: 'Stabil',
        formattedText: '0% (Stabil)'
      };
    }
    return {
      perubahanAbsolut,
      persentase: null,
      status: 'Data Baru',
      formattedText: `+${perubahanAbsolut} (Baseline Baru)`
    };
  }

  const persentase = Number((((nilaiSekarang - nilaiSebelumnya) / nilaiSebelumnya) * 100).toFixed(2));

  let status: 'Meningkat' | 'Menurun' | 'Stabil' = 'Stabil';
  if (persentase > 0.05) status = 'Meningkat';
  else if (persentase < -0.05) status = 'Menurun';

  const prefix = persentase > 0 ? '+' : '';
  const formattedText = `${prefix}${persentase.toFixed(2)}% (${status})`;

  return {
    perubahanAbsolut,
    persentase,
    status,
    formattedText
  };
}

/**
 * Menentukan klasifikasi indikator (Tinggi / Sedang / Rendah) berdasarkan threshold
 */
export function klasifikasiNilai(
  nilai: number,
  thresholdTinggi: number,
  thresholdSedang: number
): {
  kategori: 'Tinggi' | 'Sedang' | 'Rendah';
  badgeClass: string;
} {
  if (nilai >= thresholdTinggi) {
    return {
      kategori: 'Tinggi',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
  }
  if (nilai >= thresholdSedang) {
    return {
      kategori: 'Sedang',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200'
    };
  }
  return {
    kategori: 'Rendah',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200'
  };
}

/**
 * Menghasilkan kesimpulan data-driven obyektif berbasis data aktual
 */
export function generateAnalisisKesimpulan(
  periodeA: string,
  periodeB: string,
  monevList: MonevRecord[],
  kegiatanList: Kegiatan[]
): {
  ringkasanEksekutif: string;
  poinKunci: string[];
  rekomendasiSistem: string[];
  kecamatanTertinggi: { nama: string; keaktifan: number };
  kecamatanTerendah: { nama: string; keaktifan: number };
  bidangTerbanyak: string;
} {
  const dataA = monevList.filter((m) => m.periode === periodeA);
  const dataB = monevList.filter((m) => m.periode === periodeB);

  const totalAktifA = dataA.reduce((sum, item) => sum + (item.jumlah_pemuda_aktif || 0), 0);
  const totalAktifB = dataB.reduce((sum, item) => sum + (item.jumlah_pemuda_aktif || 0), 0);

  const totalTerdataB = dataB.reduce((sum, item) => sum + (item.jumlah_pemuda_terdata || 0), 0);
  const totalPrestasiB = dataB.reduce((sum, item) => sum + (item.jumlah_pemuda_berprestasi || 0), 0);

  const totalPesertaSemua = kegiatanList.reduce((sum, k) => sum + (k.jumlah_peserta || 0), 0);
  const totalPesertaPemudaSemua = kegiatanList.reduce((sum, k) => sum + (k.jumlah_peserta_pemuda || 0), 0);
  const rasioPartisipasi = hitungPersentasePartisipasi(totalPesertaPemudaSemua, totalPesertaSemua);

  const deltaAktif = hitungPersentasePerubahan(totalAktifB, totalAktifA);

  // Cari kecamatan dengan keaktifan tertinggi dan terendah di periode B
  let topKecamatan: MonevRecord | null = null;
  let lowestKecamatan: MonevRecord | null = null;
  const bidangCount: Record<string, number> = {};

  dataB.forEach((item) => {
    if (!topKecamatan || item.tingkat_keaktifan_pct > topKecamatan.tingkat_keaktifan_pct) {
      topKecamatan = item;
    }
    if (!lowestKecamatan || item.tingkat_keaktifan_pct < lowestKecamatan.tingkat_keaktifan_pct) {
      lowestKecamatan = item;
    }
    bidangCount[item.bidang_minat_dominan] = (bidangCount[item.bidang_minat_dominan] || 0) + 1;
  });

  let bidangTerbanyak = 'Kewirausahaan';
  let maxCount = 0;
  Object.keys(bidangCount).forEach((b) => {
    if (bidangCount[b] > maxCount) {
      maxCount = bidangCount[b];
      bidangTerbanyak = b;
    }
  });

  const avgKeaktifanB = hitungPersentaseKeaktifan(totalAktifB, totalTerdataB);

  const ringkasanEksekutif = `Berdasarkan perbandingan hasil monitoring dan evaluasi data aktual dari periode ${periodeA} menuju ${periodeB}, total pemuda aktif di Kota Cirebon tercatat mengalami ${
    deltaAktif.status === 'Meningkat' ? 'peningkatan' : deltaAktif.status === 'Menurun' ? 'penurunan' : 'kestabilan'
  } sebesar ${deltaAktif.formattedText} (dari ${(totalAktifA || 0).toLocaleString('id-ID')} menjadi ${(totalAktifB || 0).toLocaleString('id-ID')} pemuda aktif). Rata-rata tingkat keaktifan pemuda se-Kota Cirebon pada periode ${periodeB} berada pada angka ${avgKeaktifanB}%.`;

  const poinKunci: string[] = [
    `Total Pemuda Terdata pada periode ${periodeB} adalah ${(totalTerdataB || 0).toLocaleString('id-ID')} orang dengan ${(totalAktifB || 0).toLocaleString('id-ID')} pemuda berstatus aktif.`,
    `Tingkat partisipasi pemuda pada seluruh agenda kegiatan mencapai ${rasioPartisipasi}% (${(totalPesertaPemudaSemua || 0).toLocaleString('id-ID')} dari total ${(totalPesertaSemua || 0).toLocaleString('id-ID')} peserta).`,
    topKecamatan
      ? `Dalam data Monev periode ${periodeB}, nilai keaktifan tercatat paling tinggi di Kecamatan ${(topKecamatan as MonevRecord).kecamatan} (${(topKecamatan as MonevRecord).tingkat_keaktifan_pct}%). Angka ini adalah perbandingan pada data yang tersedia, bukan peringkat keaktifan menyeluruh atau bukti sebab-akibat.`
      : 'Data per kecamatan belum cukup untuk membuat perbandingan wilayah.',
    `Jumlah pemuda berprestasi yang tercatat dan terverifikasi pada periode evaluasi ${periodeB} adalah ${(totalPrestasiB || 0).toLocaleString('id-ID')} orang.`
  ];

  const rekomendasiSistem: string[] = [
    'Gunakan wilayah dengan nilai tercatat tinggi sebagai bahan telaah, bukan sebagai label wilayah paling aktif sebelum data kegiatan, peserta unik, organisasi, dan prestasi diverifikasi.',
    'Prioritaskan pengumpulan data yang dapat dibandingkan: pemuda pelopor, organisasi aktif, kegiatan, peserta unik, atlet binaan, dan prestasi menurut tingkat kejuaraan.',
    'Perbarui Monev secara berkala. Karena 2026 masih berjalan, gunakan rentang Januari sampai bulan terakhir data tersedia.'
  ];

  return {
    ringkasanEksekutif,
    poinKunci,
    rekomendasiSistem,
    kecamatanTertinggi: {
      nama: topKecamatan ? (topKecamatan as MonevRecord).kecamatan : 'Kesambi',
      keaktifan: topKecamatan ? (topKecamatan as MonevRecord).tingkat_keaktifan_pct : 0
    },
    kecamatanTerendah: {
      nama: lowestKecamatan ? (lowestKecamatan as MonevRecord).kecamatan : 'Lemahwungkuk',
      keaktifan: lowestKecamatan ? (lowestKecamatan as MonevRecord).tingkat_keaktifan_pct : 0
    },
    bidangTerbanyak
  };
}
