import type { KecamatanKotaCirebon, WilayahThresholdConfig } from '../types';

export const DAFTAR_KECAMATAN: KecamatanKotaCirebon[] = [
  'Kejaksan',
  'Kesambi',
  'Lemahwungkuk',
  'Harjamukti',
  'Pekalipan'
];

export const KELURAHAN_PER_KECAMATAN: Record<KecamatanKotaCirebon, string[]> = {
  Kejaksan: ['Kebonbaru', 'Kesenden', 'Sukapura', 'Kejaksan'],
  Kesambi: ['Kesambi', 'Karyamulya', 'Drajat', 'Pekiringan', 'Sunyaragi'],
  Lemahwungkuk: ['Lemahwungkuk', 'Panjunan', 'Pegambiran', 'Kesepuhan'],
  Harjamukti: ['Harjamukti', 'Kalijaga', 'Kecapi', 'Larangan', 'Argasunya'],
  Pekalipan: ['Pekalipan', 'Pekalangan', 'Pulasaren', 'Jagasatru']
};

export const DEFAULT_THRESHOLDS: WilayahThresholdConfig = {
  keaktifanTinggi: 70.0, // >= 70% Tinggi
  keaktifanSedang: 55.0, // 55% - 69.9% Sedang, <55% Rendah
  partisipasiTinggi: 75.0, // >= 75%
  partisipasiSedang: 60.0 // 60% - 74.9%
};
