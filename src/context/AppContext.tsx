import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { createRecordId } from '../utils/recordId';
import { useSnapshotSync, SyncStatus } from './useSnapshotSync';
import { api, PeminjamanApi, PeminjamanWritePayload } from '../services/api';
import {
  User,
  UserRole,
  Pemuda,
  Prestasi,
  Kegiatan,
  KegiatanOlahraga,
  MonevRecord,
  Dokumentasi,
  Laporan,
  LogAktivitas,
  WilayahThresholdConfig,
  CabangOlahraga,
  KecamatanKotaCirebon,
  // Sekretariat Types
  SuratMasuk,
  SuratKeluar,
  Disposisi,
  AgendaAdministrasi,
  DokumenUmum,
  Pegawai,
  CutiIzin,
  SuratTugas,
  PelatihanPegawai,
  BarangBMD,
  MutasiBMD,
  PemeliharaanBMD,
  InventarisasiBMD,
  ProgramDispora,
  TargetProgram,
  AnggaranKeuangan,
  RealisasiKeuangan,
  // Unit Pelaksana Types
  SaranaPrasarana,
  PeminjamanSarana,
  PemeliharaanSarana
} from '../types';
import { DEFAULT_THRESHOLDS } from '../data/referenceData';

interface AppContextType {
  currentUser: User;
  users: User[];
  currentRole: UserRole;
  switchUser: (userId: string) => void;
  activePeriode: string;
  setActivePeriode: (periode: string) => void;
  availablePeriodes: string[];
  databaseSyncStatus: SyncStatus;
  databaseSyncMessage: string;
  retryDatabaseSync: () => void;
  resolveDatabaseConflict: (choice: 'local' | 'server') => void;
  downloadDatabaseDraft: () => void;
  databaseLastSyncedAt: string | null;

  // Data Collections
  caborList: CabangOlahraga[];
  pemudaList: Pemuda[];
  prestasiList: Prestasi[];
  kegiatanList: Kegiatan[];
  kegiatanOlahragaList: KegiatanOlahraga[];
  monevList: MonevRecord[];
  dokumentasiList: Dokumentasi[];
  laporanList: Laporan[];
  logList: LogAktivitas[];
  auditLogs: LogAktivitas[];
  thresholds: WilayahThresholdConfig;
  setThresholds: (cfg: WilayahThresholdConfig) => void;
  updateThresholds: (cfg: WilayahThresholdConfig) => void;
  setRole: (role: UserRole) => void;

  // Sekretariat Collections
  suratMasukList: SuratMasuk[];
  suratKeluarList: SuratKeluar[];
  disposisiList: Disposisi[];
  agendaAdministrasiList: AgendaAdministrasi[];
  dokumenUmumList: DokumenUmum[];
  pegawaiList: Pegawai[];
  cutiList: CutiIzin[];
  suratTugasList: SuratTugas[];
  pelatihanList: PelatihanPegawai[];
  bmdList: BarangBMD[];
  mutasiBMDList: MutasiBMD[];
  pemeliharaanBMDList: PemeliharaanBMD[];
  inventarisasiBMDList: InventarisasiBMD[];
  programList: ProgramDispora[];
  targetProgramList: TargetProgram[];
  anggaranList: AnggaranKeuangan[];
  realisasiKeuanganList: RealisasiKeuangan[];

  // Unit Pelaksana Collections
  saranaList: SaranaPrasarana[];
  peminjamanList: PeminjamanSarana[];
  pemeliharaanSaranaList: PemeliharaanSarana[];
  checkJadwalBentrok: (
    id_sarana: string,
    tanggal: string,
    jam_mulai: string,
    jam_selesai: string,
    excludeId?: string
  ) => boolean;

  // CRUD Methods Existing
  addPemuda: (pemuda: Omit<Pemuda, 'id_pemuda' | 'created_at'>) => void;
  updatePemuda: (id: string, pemuda: Partial<Pemuda>) => void;
  deletePemuda: (id: string) => void;

  addPrestasi: (prestasi: Omit<Prestasi, 'id_prestasi'>) => void;
  updatePrestasi: (id: string, prestasi: Partial<Prestasi>) => void;
  deletePrestasi: (id: string) => void;

  addKegiatan: (kegiatan: Omit<Kegiatan, 'id_kegiatan' | 'created_at'>) => void;
  updateKegiatan: (id: string, kegiatan: Partial<Kegiatan>) => void;
  deleteKegiatan: (id: string) => void;

  addKegiatanOlahraga: (kor: Omit<KegiatanOlahraga, 'id_kegiatan_olahraga'>) => void;
  updateKegiatanOlahraga: (id: string, kor: Partial<KegiatanOlahraga>) => void;
  deleteKegiatanOlahraga: (id: string) => void;

  addMonev: (monev: Omit<MonevRecord, 'id_monev' | 'created_at' | 'tingkat_keaktifan_pct'>) => void;
  updateMonev: (id: string, monev: Partial<MonevRecord>) => void;
  deleteMonev: (id: string) => void;

  addDokumentasi: (dok: Omit<Dokumentasi, 'id_dokumentasi' | 'uploaded_at'>) => void;
  deleteDokumentasi: (id: string) => void;

  addLaporan: (lap: Omit<Laporan, 'id_laporan' | 'tanggal_generate'>) => void;
  deleteLaporan: (id: string) => void;

  addUser: (user: Omit<User, 'id_admin' | 'created_at'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;

  // CRUD Methods Sekretariat - Umum
  addSuratMasuk: (surat: Omit<SuratMasuk, 'id_surat' | 'created_at'>) => void;
  updateSuratMasuk: (id: string, surat: Partial<SuratMasuk>) => void;
  deleteSuratMasuk: (id: string) => void;

  addSuratKeluar: (surat: Omit<SuratKeluar, 'id_surat' | 'created_at'>) => void;
  updateSuratKeluar: (id: string, surat: Partial<SuratKeluar>) => void;
  deleteSuratKeluar: (id: string) => void;

  addDisposisi: (dsp: Omit<Disposisi, 'id_disposisi'>) => void;
  updateDisposisi: (id: string, dsp: Partial<Disposisi>) => void;
  deleteDisposisi: (id: string) => void;

  addAgendaAdministrasi: (agd: Omit<AgendaAdministrasi, 'id_agenda'>) => void;
  updateAgendaAdministrasi: (id: string, agd: Partial<AgendaAdministrasi>) => void;
  deleteAgendaAdministrasi: (id: string) => void;

  addDokumenUmum: (dok: Omit<DokumenUmum, 'id_dokumen'>) => void;
  updateDokumenUmum: (id: string, dok: Partial<DokumenUmum>) => void;
  deleteDokumenUmum: (id: string) => void;

  // CRUD Methods Sekretariat - Kepegawaian
  addPegawai: (pgw: Omit<Pegawai, 'id_pegawai'>) => void;
  updatePegawai: (id: string, pgw: Partial<Pegawai>) => void;
  deletePegawai: (id: string) => void;

  addCuti: (cuti: Omit<CutiIzin, 'id_cuti'>) => void;
  updateCuti: (id: string, cuti: Partial<CutiIzin>) => void;
  deleteCuti: (id: string) => void;

  addSuratTugas: (st: Omit<SuratTugas, 'id_surat_tugas'>) => void;
  updateSuratTugas: (id: string, st: Partial<SuratTugas>) => void;
  deleteSuratTugas: (id: string) => void;

  addPelatihan: (plt: Omit<PelatihanPegawai, 'id_pelatihan'>) => void;
  updatePelatihan: (id: string, plt: Partial<PelatihanPegawai>) => void;
  deletePelatihan: (id: string) => void;

  // CRUD Methods Sekretariat - BMD
  addBMD: (bmd: Omit<BarangBMD, 'id_bmd'>) => void;
  updateBMD: (id: string, bmd: Partial<BarangBMD>) => void;
  deleteBMD: (id: string) => void;

  addMutasiBMD: (mutasi: Omit<MutasiBMD, 'id_mutasi'>) => void;
  updateMutasiBMD: (id: string, mutasi: Partial<MutasiBMD>) => void;
  deleteMutasiBMD: (id: string) => void;

  addPemeliharaanBMD: (pmh: Omit<PemeliharaanBMD, 'id_pemeliharaan'>) => void;
  updatePemeliharaanBMD: (id: string, pmh: Partial<PemeliharaanBMD>) => void;
  deletePemeliharaanBMD: (id: string) => void;

  addInventarisasiBMD: (inv: Omit<InventarisasiBMD, 'id_inventaris'>) => void;
  updateInventarisasiBMD: (id: string, inv: Partial<InventarisasiBMD>) => void;
  deleteInventarisasiBMD: (id: string) => void;

  // CRUD Methods Sekretariat - Program & Keuangan
  addProgram: (prg: Omit<ProgramDispora, 'id_program'>) => void;
  updateProgram: (id: string, prg: Partial<ProgramDispora>) => void;
  deleteProgram: (id: string) => void;

  addTargetProgram: (tgt: Omit<TargetProgram, 'id_target'>) => void;
  deleteTargetProgram: (id: string) => void;

  addAnggaran: (ang: Omit<AnggaranKeuangan, 'id_anggaran'>) => void;
  updateAnggaran: (id: string, ang: Partial<AnggaranKeuangan>) => void;
  deleteAnggaran: (id: string) => void;

  addRealisasiKeuangan: (rls: Omit<RealisasiKeuangan, 'id_realisasi'>) => void;
  updateRealisasiKeuangan: (id: string, rls: Partial<RealisasiKeuangan>) => void;
  deleteRealisasiKeuangan: (id: string) => void;

  // CRUD Methods Unit Pelaksana
  addSarana: (sar: Omit<SaranaPrasarana, 'id_sarana'>) => void;
  updateSarana: (id: string, sar: Partial<SaranaPrasarana>) => void;
  deleteSarana: (id: string) => void;

  addPeminjaman: (pmj: Omit<PeminjamanSarana, 'id_peminjaman' | 'created_at'>) => Promise<{ success: boolean; message: string }>;
  updatePeminjaman: (id: string, pmj: Partial<PeminjamanSarana>) => Promise<{ success: boolean; message: string }>;
  deletePeminjaman: (id: string) => Promise<void>;
  verifikasiPeminjaman: (
    id: string,
    status: PeminjamanSarana['status'],
    note?: string
  ) => Promise<void>;
  verifikasiPembayaranPeminjaman: (id: string, status?: 'VERIFIED' | 'FAILED') => Promise<void>;

  addPemeliharaanSarana: (pmh: Omit<PemeliharaanSarana, 'id_pemeliharaan'>) => void;
  updatePemeliharaanSarana: (id: string, pmh: Partial<PemeliharaanSarana>) => void;
  deletePemeliharaanSarana: (id: string) => void;

  logActivity: (
    aktivitas: LogAktivitas['aktivitas'],
    tabel_target: string,
    id_target: string,
    deskripsi: string
  ) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function protectMutations(value: AppContextType, authenticatedRole?: string): AppContextType {
  if (authenticatedRole === 'admin') return value;

  return new Proxy(value, {
    get(target, property, receiver) {
      const original = Reflect.get(target, property, receiver);
      const name = String(property);
      const isMutation = /^(add|update|delete)/.test(name)
        || name === 'setThresholds'
        || name === 'updateThresholds'
        || name === 'verifikasiPeminjaman'
        || name === 'verifikasiPembayaranPeminjaman';

      if (!isMutation || typeof original !== 'function') return original;

      return () => {
        window.alert('Akun Pimpinan memiliki akses baca saja. Gunakan akun Admin untuk mengubah data.');
        if (name === 'addPeminjaman' || name === 'updatePeminjaman') {
          return Promise.resolve({ success: false, message: 'Akses baca saja.' });
        }
        if (name === 'deletePeminjaman' || name === 'verifikasiPeminjaman' || name === 'verifikasiPembayaranPeminjaman') {
          return Promise.resolve();
        }
        return undefined;
      };
    },
  });
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user: authenticatedUser } = useAuth();
  // Identity and permissions come from the authenticated server session.
  const currentUser: User = {
    id_admin: String(authenticatedUser?.id ?? ''),
    nama: authenticatedUser?.name ?? '',
    username: authenticatedUser?.username ?? '',
    email: authenticatedUser?.email ?? '',
    role: authenticatedUser?.role ?? 'pimpinan',
    nip: authenticatedUser?.nip,
    jabatan: authenticatedUser?.jabatan ?? '',
    created_at: '',
  };
  const [users, setUsers] = useState<User[]>(() => [currentUser]);
  const currentRole: UserRole = currentUser.role;
  const [activePeriode, setActivePeriode] = useState<string>('2025-S2');
  const [thresholds, setThresholdsState] = useState<WilayahThresholdConfig>(DEFAULT_THRESHOLDS);

  // Private records are loaded from authenticated APIs, never from bundled fixtures
  // or the previous, shared localStorage cache.
  const [caborList, setCaborList] = useState<CabangOlahraga[]>([]);
  const [pemudaList, setPemudaList] = useState<Pemuda[]>([]);
  const [prestasiList, setPrestasiList] = useState<Prestasi[]>([]);
  const [kegiatanList, setKegiatanList] = useState<Kegiatan[]>([]);
  const [kegiatanOlahragaList, setKegiatanOlahragaList] = useState<KegiatanOlahraga[]>([]);
  const [monevList, setMonevList] = useState<MonevRecord[]>([]);
  const [dokumentasiList, setDokumentasiList] = useState<Dokumentasi[]>([]);
  const [laporanList, setLaporanList] = useState<Laporan[]>([]);
  const [logList, setLogList] = useState<LogAktivitas[]>([]);
  const [suratMasukList, setSuratMasukList] = useState<SuratMasuk[]>([]);
  const [suratKeluarList, setSuratKeluarList] = useState<SuratKeluar[]>([]);
  const [disposisiList, setDisposisiList] = useState<Disposisi[]>([]);
  const [agendaAdministrasiList, setAgendaAdministrasiList] = useState<AgendaAdministrasi[]>([]);
  const [dokumenUmumList, setDokumenUmumList] = useState<DokumenUmum[]>([]);
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([]);
  const [cutiList, setCutiList] = useState<CutiIzin[]>([]);
  const [suratTugasList, setSuratTugasList] = useState<SuratTugas[]>([]);
  const [pelatihanList, setPelatihanList] = useState<PelatihanPegawai[]>([]);
  const [bmdList, setBmdList] = useState<BarangBMD[]>([]);
  const [mutasiBMDList, setMutasiBMDList] = useState<MutasiBMD[]>([]);
  const [pemeliharaanBMDList, setPemeliharaanBMDList] = useState<PemeliharaanBMD[]>([]);
  const [inventarisasiBMDList, setInventarisasiBMDList] = useState<InventarisasiBMD[]>([]);
  const [programList, setProgramList] = useState<ProgramDispora[]>([]);
  const [targetProgramList, setTargetProgramList] = useState<TargetProgram[]>([]);
  const [anggaranList, setAnggaranList] = useState<AnggaranKeuangan[]>([]);
  const [realisasiKeuanganList, setRealisasiKeuanganList] = useState<RealisasiKeuangan[]>([]);
  const [saranaList, setSaranaList] = useState<SaranaPrasarana[]>([]);
  const [peminjamanList, setPeminjamanList] = useState<PeminjamanSarana[]>([]);
  const [pemeliharaanSaranaList, setPemeliharaanSaranaList] = useState<PemeliharaanSarana[]>([]);

  const mapPeminjamanApi = (item: PeminjamanApi): PeminjamanSarana => ({
    id_peminjaman: item.id.toString(),
    id_sarana: item.fasilitas_id || saranaList.find((s) => s.nama_fasilitas === item.fasilitas_nama)?.id_sarana || '',
    nama_sarana: item.fasilitas_nama,
    biaya_sewa: Number(item.biaya_sewa || 0),
    tariff_snapshot: item.tariff_snapshot,
    nama_pemohon: item.nama_peminjam,
    instansi: item.instansi || '',
    no_kontak: item.nomor_telepon,
    tanggal: item.tanggal_peminjaman,
    jam_mulai: item.jam_mulai ? item.jam_mulai.substring(0, 5) : '',
    jam_selesai: item.jam_selesai ? item.jam_selesai.substring(0, 5) : '',
    keperluan: item.keperluan,
    tujuan_penggunaan: item.keperluan,
    jumlah_peserta: Number(item.jumlah_peserta || 0),
    status: item.status === 'menunggu_verifikasi' ? 'Diajukan' :
            item.status === 'disetujui' ? 'Disetujui' :
            item.status === 'ditolak' ? 'Ditolak' :
            item.status === 'dibatalkan' ? 'Dibatalkan' :
            item.status === 'selesai' ? 'Selesai' : item.status,
    catatan_admin: item.catatan_admin || '',
    sumber: item.sumber,
    payment_status: item.payment_status,
    booking_status: item.booking_status,
    dokumen_pendukung: item.dokumen_pendukung,
    has_payment_proof: item.has_payment_proof,
    sisapor_code: item.kode_pengajuan,
    created_at: item.created_at,
  });

  const toPeminjamanPayload = (item: Omit<PeminjamanSarana, 'id_peminjaman' | 'created_at'> | PeminjamanSarana): PeminjamanWritePayload => {
    const normalizedStatus = String(item.status).toLowerCase();
    const status: PeminjamanWritePayload['status'] =
      normalizedStatus === 'disetujui' ? 'disetujui' :
      normalizedStatus === 'ditolak' ? 'ditolak' :
      normalizedStatus === 'dibatalkan' ? 'dibatalkan' :
      normalizedStatus === 'selesai' ? 'selesai' : 'menunggu_verifikasi';

    return {
      tariff_rule_id: item.tariff_rule_id,
      tariff_version: item.tariff_version,
      usage: item.usage,

      fasilitas_id: item.id_sarana,
      fasilitas_nama: item.nama_sarana,
      nama_peminjam: item.nama_pemohon,
      instansi: item.instansi || item.instansi_organisasi || '',
      nomor_telepon: item.no_kontak || item.kontak || '',
      tanggal_peminjaman: item.tanggal,
      jam_mulai: item.jam_mulai,
      jam_selesai: item.jam_selesai,
      keperluan: item.keperluan || item.tujuan_penggunaan || '',
      jumlah_peserta: Number(item.jumlah_peserta || 0),
      status,
      catatan_admin: item.catatan_admin || item.verification_note || '',
    };
  };

  const appDataSnapshot = useMemo<Record<string, unknown>>(() => ({
    activePeriode,
    caborList,
    pemudaList,
    prestasiList,
    kegiatanList,
    kegiatanOlahragaList,
    monevList,
    dokumentasiList,
    laporanList,
    logList,
    thresholds,
    suratMasukList,
    suratKeluarList,
    disposisiList,
    agendaAdministrasiList,
    dokumenUmumList,
    cutiList,
    suratTugasList,
    pelatihanList,
    bmdList,
    mutasiBMDList,
    pemeliharaanBMDList,
    inventarisasiBMDList,
    programList,
    targetProgramList,
    anggaranList,
    realisasiKeuanganList,
    pemeliharaanSaranaList,
  }), [
    activePeriode, caborList, pemudaList, prestasiList, kegiatanList, kegiatanOlahragaList,
    monevList, dokumentasiList, laporanList, logList, thresholds, suratMasukList,
    suratKeluarList, disposisiList, agendaAdministrasiList, dokumenUmumList,
    cutiList, suratTugasList, pelatihanList, bmdList, mutasiBMDList, pemeliharaanBMDList,
    inventarisasiBMDList, programList, targetProgramList, anggaranList, realisasiKeuanganList,
    pemeliharaanSaranaList,
  ]);

  const applyDatabasePayload = (payload: Record<string, unknown>) => {
    if (typeof payload.activePeriode === 'string') setActivePeriode(payload.activePeriode);
    if (Array.isArray(payload.caborList)) setCaborList(payload.caborList as CabangOlahraga[]);
    if (Array.isArray(payload.pemudaList)) setPemudaList(payload.pemudaList as Pemuda[]);
    if (Array.isArray(payload.prestasiList)) setPrestasiList(payload.prestasiList as Prestasi[]);
    if (Array.isArray(payload.kegiatanList)) setKegiatanList(payload.kegiatanList as Kegiatan[]);
    if (Array.isArray(payload.kegiatanOlahragaList)) setKegiatanOlahragaList(payload.kegiatanOlahragaList as KegiatanOlahraga[]);
    if (Array.isArray(payload.monevList)) setMonevList(payload.monevList as MonevRecord[]);
    if (Array.isArray(payload.dokumentasiList)) setDokumentasiList(payload.dokumentasiList as Dokumentasi[]);
    if (Array.isArray(payload.laporanList)) setLaporanList(payload.laporanList as Laporan[]);
    if (Array.isArray(payload.logList)) setLogList(payload.logList as LogAktivitas[]);
    if (payload.thresholds && typeof payload.thresholds === 'object') setThresholdsState(payload.thresholds as WilayahThresholdConfig);
    if (Array.isArray(payload.suratMasukList)) setSuratMasukList(payload.suratMasukList as SuratMasuk[]);
    if (Array.isArray(payload.suratKeluarList)) setSuratKeluarList(payload.suratKeluarList as SuratKeluar[]);
    if (Array.isArray(payload.disposisiList)) setDisposisiList(payload.disposisiList as Disposisi[]);
    if (Array.isArray(payload.agendaAdministrasiList)) setAgendaAdministrasiList(payload.agendaAdministrasiList as AgendaAdministrasi[]);
    if (Array.isArray(payload.dokumenUmumList)) setDokumenUmumList(payload.dokumenUmumList as DokumenUmum[]);
    if (Array.isArray(payload.cutiList)) setCutiList(payload.cutiList as CutiIzin[]);
    if (Array.isArray(payload.suratTugasList)) setSuratTugasList(payload.suratTugasList as SuratTugas[]);
    if (Array.isArray(payload.pelatihanList)) setPelatihanList(payload.pelatihanList as PelatihanPegawai[]);
    if (Array.isArray(payload.bmdList)) setBmdList(payload.bmdList as BarangBMD[]);
    if (Array.isArray(payload.mutasiBMDList)) setMutasiBMDList(payload.mutasiBMDList as MutasiBMD[]);
    if (Array.isArray(payload.pemeliharaanBMDList)) setPemeliharaanBMDList(payload.pemeliharaanBMDList as PemeliharaanBMD[]);
    if (Array.isArray(payload.inventarisasiBMDList)) setInventarisasiBMDList(payload.inventarisasiBMDList as InventarisasiBMD[]);
    if (Array.isArray(payload.programList)) setProgramList(payload.programList as ProgramDispora[]);
    if (Array.isArray(payload.targetProgramList)) setTargetProgramList(payload.targetProgramList as TargetProgram[]);
    if (Array.isArray(payload.anggaranList)) setAnggaranList(payload.anggaranList as AnggaranKeuangan[]);
    if (Array.isArray(payload.realisasiKeuanganList)) setRealisasiKeuanganList(payload.realisasiKeuanganList as RealisasiKeuangan[]);
    if (Array.isArray(payload.pemeliharaanSaranaList)) setPemeliharaanSaranaList(payload.pemeliharaanSaranaList as PemeliharaanSarana[]);
  };
  const { databaseSyncStatus, databaseSyncMessage, databaseLastSyncedAt, retryDatabaseSync, resolveDatabaseConflict } =
    useSnapshotSync(authenticatedUser, appDataSnapshot, applyDatabasePayload);
  const downloadDatabaseDraft = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(appDataSnapshot, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'simap-draft-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Refresh shared facilities and reservations without replacing unsaved snapshot edits.
  useEffect(() => {
    if (!authenticatedUser?.id) return;
    let active = true;
    let loading = false;
    const refreshAvailability = async () => {
      if (loading || document.hidden ||
          !['synced', 'readonly'].includes(databaseSyncStatus)) return;
      loading = true;
      try {
        const [facilities, bookings, employees] = await Promise.all([api.getSaranaList(), api.getPeminjamanList(), api.getPegawaiList()]);
        if (!active) return;
        if (employees.status === 'success') setPegawaiList(employees.data as Pegawai[]);
        if (facilities.status === 'success') setSaranaList(facilities.data as SaranaPrasarana[]);
        if (bookings.status === 'success') setPeminjamanList(bookings.data.map(mapPeminjamanApi));
      } catch (error) {
        console.warn('Pembaruan ketersediaan fasilitas gagal:', error);
      } finally { loading = false; }
    };
    void refreshAvailability();
    const timer = window.setInterval(refreshAvailability, 15000);
    window.addEventListener('focus', refreshAvailability);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('focus', refreshAvailability);
    };
  }, [authenticatedUser?.id, databaseSyncStatus]);

  // Derived available periods from monev data
  const availablePeriodes = Array.from(new Set(monevList.map((m) => m.periode))).sort();

  const logActivity = (
    aktivitas: LogAktivitas['aktivitas'],
    tabel_target: string,
    id_target: string,
    deskripsi: string
  ) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
      2,
      '0'
    )}:${String(now.getSeconds()).padStart(2, '0')}`;

    const newLog: LogAktivitas = {
      id_log: createRecordId('LOG'),
      id_admin: currentUser.id_admin,
      nama_admin: currentUser.nama,
      role: currentUser.role,
      aktivitas,
      tabel_target,
      id_target,
      deskripsi,
      waktu: formattedDate,
      ip_address: '192.168.10.' + (Math.floor(Math.random() * 20) + 10)
    };

    setLogList((prev) => [newLog, ...prev]);
  };

  // Switching identities requires a new server login.
  const switchUser = (_userId: string) => {};
  const setRole = (_role: UserRole) => {};

  const setThresholds = (cfg: WilayahThresholdConfig) => {
    setThresholdsState(cfg);
    logActivity('UPDATE', 'sys_thresholds', 'CONFIG', 'Memperbarui parameter threshold analisis wilayah');
  };

  // CRUD Implementations
  const addPemuda = (pemuda: Omit<Pemuda, 'id_pemuda' | 'created_at'>) => {
    const id = createRecordId('PMD');
    const newRecord: Pemuda = {
      ...pemuda,
      id_pemuda: id,
      created_at: new Date().toISOString().split('T')[0]
    };
    setPemudaList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_pemuda', id, `Menambahkan data pemuda kode ${pemuda.kode_registrasi} (${pemuda.kecamatan})`);
  };

  const updatePemuda = (id: string, pemuda: Partial<Pemuda>) => {
    setPemudaList((prev) => prev.map((p) => (p.id_pemuda === id ? { ...p, ...pemuda } : p)));
    logActivity('UPDATE', 'tbl_pemuda', id, `Memperbarui data pemuda ID ${id}`);
  };

  const deletePemuda = (id: string) => {
    setPemudaList((prev) => prev.filter((p) => p.id_pemuda !== id));
    logActivity('DELETE', 'tbl_pemuda', id, `Menghapus data pemuda ID ${id}`);
  };

  const addPrestasi = (prestasi: Omit<Prestasi, 'id_prestasi'>) => {
    const id = createRecordId('PRS');
    const newRecord: Prestasi = {
      ...prestasi,
      id_prestasi: id
    };
    setPrestasiList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_prestasi', id, `Menambahkan catatan prestasi: ${prestasi.nama_prestasi} (${prestasi.nama_atlet_pemuda})`);
  };

  const updatePrestasi = (id: string, prestasi: Partial<Prestasi>) => {
    setPrestasiList((prev) => prev.map((p) => (p.id_prestasi === id ? { ...p, ...prestasi } : p)));
    logActivity('UPDATE', 'tbl_prestasi', id, `Memperbarui data prestasi ID ${id}`);
  };

  const deletePrestasi = (id: string) => {
    setPrestasiList((prev) => prev.filter((p) => p.id_prestasi !== id));
    logActivity('DELETE', 'tbl_prestasi', id, `Menghapus data prestasi ID ${id}`);
  };

  const addKegiatan = (kegiatan: Omit<Kegiatan, 'id_kegiatan' | 'created_at'>) => {
    const id = createRecordId('KGT');
    const now = new Date();
    const formattedDateTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(
      now.getSeconds()
    ).padStart(2, '0')}`;

    const newRecord: Kegiatan = {
      ...kegiatan,
      id_kegiatan: id,
      waktu_input: kegiatan.waktu_input || formattedDateTime,
      user_input: kegiatan.user_input || currentUser.nama,
      created_at: new Date().toISOString().split('T')[0]
    };
    setKegiatanList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_kegiatan', id, `Menambahkan agenda kegiatan: ${kegiatan.nama_kegiatan}`);
  };

  const updateKegiatan = (id: string, kegiatan: Partial<Kegiatan>) => {
    setKegiatanList((prev) => prev.map((k) => (k.id_kegiatan === id ? { ...k, ...kegiatan } : k)));
    logActivity('UPDATE', 'tbl_kegiatan', id, `Memperbarui rincian kegiatan ID ${id}`);
  };

  const deleteKegiatan = (id: string) => {
    setKegiatanList((prev) => prev.filter((k) => k.id_kegiatan !== id));
    logActivity('DELETE', 'tbl_kegiatan', id, `Menghapus kegiatan ID ${id}`);
  };

  const addKegiatanOlahraga = (kor: Omit<KegiatanOlahraga, 'id_kegiatan_olahraga'>) => {
    const id = createRecordId('KOR');
    const newRecord: KegiatanOlahraga = {
      ...kor,
      id_kegiatan_olahraga: id
    };
    setKegiatanOlahragaList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_kegiatan_olahraga', id, `Menambahkan event olahraga: ${kor.nama_kegiatan} (${kor.cabor})`);
  };

  const updateKegiatanOlahraga = (id: string, kor: Partial<KegiatanOlahraga>) => {
    setKegiatanOlahragaList((prev) => prev.map((k) => (k.id_kegiatan_olahraga === id ? { ...k, ...kor } : k)));
    logActivity('UPDATE', 'tbl_kegiatan_olahraga', id, `Memperbarui event olahraga ID ${id}`);
  };

  const deleteKegiatanOlahraga = (id: string) => {
    setKegiatanOlahragaList((prev) => prev.filter((k) => k.id_kegiatan_olahraga !== id));
    logActivity('DELETE', 'tbl_kegiatan_olahraga', id, `Menghapus event olahraga ID ${id}`);
  };

  const addMonev = (monev: Omit<MonevRecord, 'id_monev' | 'created_at' | 'tingkat_keaktifan_pct'>) => {
    const id = createRecordId('MNV');
    const pct = monev.jumlah_pemuda_terdata > 0
      ? Number(((monev.jumlah_pemuda_aktif / monev.jumlah_pemuda_terdata) * 100).toFixed(2))
      : 0;

    const newRecord: MonevRecord = {
      ...monev,
      id_monev: id,
      tingkat_keaktifan_pct: pct,
      created_at: new Date().toISOString().split('T')[0]
    };
    setMonevList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_monev', id, `Menambahkan laporan Monev wilayah ${monev.kecamatan} (${monev.periode})`);
  };

  const updateMonev = (id: string, monev: Partial<MonevRecord>) => {
    setMonevList((prev) =>
      prev.map((m) => {
        if (m.id_monev === id) {
          const updated = { ...m, ...monev };
          if (updated.jumlah_pemuda_terdata > 0) {
            updated.tingkat_keaktifan_pct = Number(
              ((updated.jumlah_pemuda_aktif / updated.jumlah_pemuda_terdata) * 100).toFixed(2)
            );
          }
          return updated;
        }
        return m;
      })
    );
    logActivity('UPDATE', 'tbl_monev', id, `Memperbarui data Monev ID ${id}`);
  };

  const deleteMonev = (id: string) => {
    setMonevList((prev) => prev.filter((m) => m.id_monev !== id));
    logActivity('DELETE', 'tbl_monev', id, `Menghapus data Monev ID ${id}`);
  };

  const addDokumentasi = (dok: Omit<Dokumentasi, 'id_dokumentasi' | 'uploaded_at'>) => {
    const id = createRecordId('DOC');
    const newRecord: Dokumentasi = {
      ...dok,
      id_dokumentasi: id,
      uploaded_at: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setDokumentasiList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_dokumentasi', id, `Mengunggah berkas dokumentasi: ${dok.nama_file}`);
  };

  const deleteDokumentasi = (id: string) => {
    setDokumentasiList((prev) => prev.filter((d) => d.id_dokumentasi !== id));
    logActivity('DELETE', 'tbl_dokumentasi', id, `Menghapus dokumentasi ID ${id}`);
  };

  const addLaporan = (lap: Omit<Laporan, 'id_laporan' | 'tanggal_generate'>) => {
    const id = createRecordId('LAP');
    const newRecord: Laporan = {
      ...lap,
      id_laporan: id,
      tanggal_generate: new Date().toISOString().split('T')[0]
    };
    setLaporanList((prev) => [newRecord, ...prev]);
    logActivity('GENERATE_REPORT', 'tbl_laporan', id, `Menerbitkan laporan resmi: ${lap.judul_laporan}`);
  };

  const deleteLaporan = (id: string) => {
    setLaporanList((prev) => prev.filter((l) => l.id_laporan !== id));
    logActivity('DELETE', 'tbl_laporan', id, `Menghapus entri laporan ID ${id}`);
  };

  const addUser = (user: Omit<User, 'id_admin' | 'created_at'>) => {
    const id = createRecordId('USR');
    const newRecord: User = {
      ...user,
      id_admin: id,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19)
    };
    setUsers((prev) => [...prev, newRecord]);
    logActivity('INSERT', 'tbl_admin', id, `Mendaftarkan pengguna baru: ${user.nama} (${user.role})`);
  };

  const updateUser = (id: string, user: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id_admin === id ? { ...u, ...user } : u)));
    logActivity('UPDATE', 'tbl_admin', id, `Memperbarui akun pengguna ID ${id}`);
  };

  // =========================================================================
  // CRUD METHODS: SEKRETARIAT - UMUM
  // =========================================================================
  const addSuratMasuk = (surat: Omit<SuratMasuk, 'id_surat' | 'created_at'>) => {
    const id = createRecordId('SM');
    const newRecord: SuratMasuk = {
      ...surat,
      id_surat: id,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19)
    };
    setSuratMasukList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_surat_masuk', id, `Penerimaan surat masuk No. ${surat.nomor_surat} dari ${surat.pengirim}`);
  };

  const updateSuratMasuk = (id: string, surat: Partial<SuratMasuk>) => {
    setSuratMasukList((prev) => prev.map((s) => (s.id_surat === id ? { ...s, ...surat } : s)));
    logActivity('UPDATE', 'tbl_surat_masuk', id, `Memperbarui data surat masuk ID ${id}`);
  };

  const deleteSuratMasuk = (id: string) => {
    setSuratMasukList((prev) => prev.filter((s) => s.id_surat !== id));
    logActivity('DELETE', 'tbl_surat_masuk', id, `Menghapus arsip surat masuk ID ${id}`);
  };

  const addSuratKeluar = (surat: Omit<SuratKeluar, 'id_surat' | 'created_at'>) => {
    const id = createRecordId('SK');
    const newRecord: SuratKeluar = {
      ...surat,
      id_surat: id,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19)
    };
    setSuratKeluarList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_surat_keluar', id, `Penerbitan surat keluar No. ${surat.nomor_surat} tujuan ${surat.tujuan}`);
  };

  const updateSuratKeluar = (id: string, surat: Partial<SuratKeluar>) => {
    setSuratKeluarList((prev) => prev.map((s) => (s.id_surat === id ? { ...s, ...surat } : s)));
    logActivity('UPDATE', 'tbl_surat_keluar', id, `Memperbarui surat keluar ID ${id}`);
  };

  const deleteSuratKeluar = (id: string) => {
    setSuratKeluarList((prev) => prev.filter((s) => s.id_surat !== id));
    logActivity('DELETE', 'tbl_surat_keluar', id, `Menghapus surat keluar ID ${id}`);
  };

  const addDisposisi = (dsp: Omit<Disposisi, 'id_disposisi'>) => {
    const id = createRecordId('DSP');
    const newRecord: Disposisi = {
      ...dsp,
      id_disposisi: id
    };
    setDisposisiList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_disposisi', id, `Disposisi surat ${dsp.nomor_surat_ref} ke ${dsp.ditujukan_kepada}`);
  };

  const updateDisposisi = (id: string, dsp: Partial<Disposisi>) => {
    setDisposisiList((prev) => prev.map((d) => (d.id_disposisi === id ? { ...d, ...dsp } : d)));
    logActivity('UPDATE', 'tbl_disposisi', id, `Memperbarui disposisi ID ${id}`);
  };

  const deleteDisposisi = (id: string) => {
    setDisposisiList((prev) => prev.filter((d) => d.id_disposisi !== id));
    logActivity('DELETE', 'tbl_disposisi', id, `Menghapus disposisi ID ${id}`);
  };

  const addAgendaAdministrasi = (agd: Omit<AgendaAdministrasi, 'id_agenda'>) => {
    const id = createRecordId('AGD');
    const newRecord: AgendaAdministrasi = {
      ...agd,
      id_agenda: id
    };
    setAgendaAdministrasiList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_agenda_administrasi', id, `Menjadwalkan agenda: ${agd.nama_agenda}`);
  };

  const updateAgendaAdministrasi = (id: string, agd: Partial<AgendaAdministrasi>) => {
    setAgendaAdministrasiList((prev) => prev.map((a) => (a.id_agenda === id ? { ...a, ...agd } : a)));
    logActivity('UPDATE', 'tbl_agenda_administrasi', id, `Memperbarui status agenda ID ${id}`);
  };

  const deleteAgendaAdministrasi = (id: string) => {
    setAgendaAdministrasiList((prev) => prev.filter((a) => a.id_agenda !== id));
    logActivity('DELETE', 'tbl_agenda_administrasi', id, `Menghapus agenda ID ${id}`);
  };

  const addDokumenUmum = (dok: Omit<DokumenUmum, 'id_dokumen'>) => {
    const id = createRecordId('DOK');
    const newRecord: DokumenUmum = {
      ...dok,
      id_dokumen: id
    };
    setDokumenUmumList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_dokumen_umum', id, `Mengunggah dokumen arsip: ${dok.judul}`);
  };

  const deleteDokumenUmum = (id: string) => {
    setDokumenUmumList((prev) => prev.filter((d) => d.id_dokumen !== id));
    logActivity('DELETE', 'tbl_dokumen_umum', id, `Menghapus dokumen arsip ID ${id}`);
  };

  const updateDokumenUmum = (id: string, dok: Partial<DokumenUmum>) => {
    setDokumenUmumList((prev) => prev.map((d) => d.id_dokumen === id ? { ...d, ...dok } : d));
    logActivity('UPDATE', 'tbl_dokumen_umum', id, `Memperbarui arsip ID ${id}`);
  };

  // =========================================================================
  // CRUD METHODS: SEKRETARIAT - KEPEGAWAIAN
  // =========================================================================
  const addPegawai = async (pgw: Omit<Pegawai, 'id_pegawai'>) => {
    try {
      const res = await api.createPegawai(pgw);
      if (res.status === 'success') {
        const newRecord = res.data;
        setPegawaiList((prev) => [...prev, newRecord]);
        logActivity('INSERT', 'tbl_pegawai', newRecord.id_pegawai, `Mendaftarkan data pegawai: ${newRecord.nama}`);
      }
    } catch (err) {
      console.error('Gagal menambah pegawai:', err);
      alert('Gagal menyimpan data pegawai ke server.');
    }
  };

  const updatePegawai = async (id: string, pgw: Partial<Pegawai>) => {
    try {
      const res = await api.updatePegawai(id, pgw);
      if (res.status === 'success') {
        setPegawaiList((prev) => prev.map((p) => (p.id_pegawai === id ? { ...p, ...res.data } : p)));
        logActivity('UPDATE', 'tbl_pegawai', id, `Memperbarui profil kepegawaian ID ${id}`);
      }
    } catch (err) {
      console.error('Gagal memperbarui pegawai:', err);
      alert('Gagal memperbarui data pegawai ke server.');
    }
  };

  const deletePegawai = async (id: string) => {
    try {
      const res = await api.deletePegawai(id);
      if (res.status === 'success') {
        setPegawaiList((prev) => prev.filter((p) => p.id_pegawai !== id));
        logActivity('DELETE', 'tbl_pegawai', id, `Menghapus data pegawai ID ${id}`);
      }
    } catch (err) {
      console.error('Gagal menghapus pegawai:', err);
      alert('Gagal menghapus data pegawai ke server.');
    }
  };

  const addCuti = (cuti: Omit<CutiIzin, 'id_cuti'>) => {
    const id = createRecordId('CUT');
    const newRecord: CutiIzin = {
      ...cuti,
      id_cuti: id
    };
    setCutiList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_cuti_izin', id, `Pengajuan ${cuti.jenis} oleh ${cuti.nama_pegawai}`);
  };

  const updateCuti = (id: string, cuti: Partial<CutiIzin>) => {
    setCutiList((prev) => prev.map((c) => (c.id_cuti === id ? { ...c, ...cuti } : c)));
    logActivity('UPDATE', 'tbl_cuti_izin', id, `Memperbarui status pengajuan cuti ID ${id}`);
  };

  const deleteCuti = (id: string) => {
    setCutiList((prev) => prev.filter((c) => c.id_cuti !== id));
    logActivity('DELETE', 'tbl_cuti_izin', id, `Menghapus pengajuan cuti ID ${id}`);
  };

  const addSuratTugas = (st: Omit<SuratTugas, 'id_surat_tugas'>) => {
    const id = createRecordId('ST');
    const newRecord: SuratTugas = {
      ...st,
      id_surat_tugas: id
    };
    setSuratTugasList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_surat_tugas', id, `Penerbitan Surat Tugas No. ${st.nomor_surat} ke ${st.tujuan}`);
  };

  const updateSuratTugas = (id: string, st: Partial<SuratTugas>) => {
    setSuratTugasList((prev) => prev.map((s) => (s.id_surat_tugas === id ? { ...s, ...st } : s)));
    logActivity('UPDATE', 'tbl_surat_tugas', id, `Memperbarui status Surat Tugas ID ${id}`);
  };

  const deleteSuratTugas = (id: string) => {
    setSuratTugasList((prev) => prev.filter((s) => s.id_surat_tugas !== id));
    logActivity('DELETE', 'tbl_surat_tugas', id, `Menghapus Surat Tugas ID ${id}`);
  };

  const addPelatihan = (plt: Omit<PelatihanPegawai, 'id_pelatihan'>) => {
    const id = createRecordId('PLT');
    const newRecord: PelatihanPegawai = {
      ...plt,
      id_pelatihan: id
    };
    setPelatihanList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_pelatihan_pegawai', id, `Mencatat keikutsertaan pelatihan: ${plt.nama_pelatihan}`);
  };

  const deletePelatihan = (id: string) => {
    setPelatihanList((prev) => prev.filter((p) => p.id_pelatihan !== id));
    logActivity('DELETE', 'tbl_pelatihan_pegawai', id, `Menghapus riwayat pelatihan ID ${id}`);
  };

  const updatePelatihan = (id: string, plt: Partial<PelatihanPegawai>) => {
    setPelatihanList((prev) => prev.map((p) => p.id_pelatihan === id ? { ...p, ...plt } : p));
    logActivity('UPDATE', 'tbl_pelatihan_pegawai', id, `Memperbarui pelatihan ID ${id}`);
  };

  // =========================================================================
  // CRUD METHODS: SEKRETARIAT - BMD
  // =========================================================================
  const addBMD = (bmd: Omit<BarangBMD, 'id_bmd'>) => {
    const id = createRecordId('BMD');
    const newRecord: BarangBMD = {
      ...bmd,
      id_bmd: id
    };
    setBmdList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_bmd', id, `Registrasi aset BMD: ${bmd.nama_barang} (${bmd.kode_barang})`);
  };

  const updateBMD = (id: string, bmd: Partial<BarangBMD>) => {
    setBmdList((prev) => prev.map((b) => (b.id_bmd === id ? { ...b, ...bmd } : b)));
    logActivity('UPDATE', 'tbl_bmd', id, `Memperbarui rincian aset BMD ID ${id}`);
  };

  const deleteBMD = (id: string) => {
    setBmdList((prev) => prev.filter((b) => b.id_bmd !== id));
    logActivity('DELETE', 'tbl_bmd', id, `Menghapus aset BMD ID ${id}`);
  };

  const addMutasiBMD = (mutasi: Omit<MutasiBMD, 'id_mutasi'>) => {
    const id = createRecordId('MUT');
    const newRecord: MutasiBMD = {
      ...mutasi,
      id_mutasi: id
    };
    setMutasiBMDList((prev) => [newRecord, ...prev]);
    // Jika pemindahan lokasi, update lokasi di master barang
    if (mutasi.lokasi_baru) {
      setBmdList((prev) =>
        prev.map((b) => (b.id_bmd === mutasi.id_bmd ? { ...b, lokasi: mutasi.lokasi_baru, penanggung_jawab: mutasi.pj_baru || b.penanggung_jawab } : b))
      );
    }
    logActivity('INSERT', 'tbl_mutasi_bmd', id, `Mutasi aset BMD ${mutasi.nama_barang} ke ${mutasi.lokasi_baru}`);
  };

  const deleteMutasiBMD = (id: string) => {
    setMutasiBMDList((prev) => prev.filter((m) => m.id_mutasi !== id));
    logActivity('DELETE', 'tbl_mutasi_bmd', id, `Menghapus riwayat mutasi BMD ID ${id}`);
  };

  const updateMutasiBMD = (id: string, mutasi: Partial<MutasiBMD>) => {
    setMutasiBMDList((prev) => prev.map((m) => m.id_mutasi === id ? { ...m, ...mutasi } : m));
    if (mutasi.id_bmd && mutasi.lokasi_baru) {
      setBmdList((prev) => prev.map((b) => b.id_bmd === mutasi.id_bmd ? { ...b, lokasi: mutasi.lokasi_baru!, penanggung_jawab: mutasi.pj_baru || b.penanggung_jawab } : b));
    }
    logActivity('UPDATE', 'tbl_mutasi_bmd', id, `Memperbarui mutasi aset ID ${id}`);
  };

  const addPemeliharaanBMD = (pmh: Omit<PemeliharaanBMD, 'id_pemeliharaan'>) => {
    const id = createRecordId('PMH');
    const newRecord: PemeliharaanBMD = {
      ...pmh,
      id_pemeliharaan: id
    };
    setPemeliharaanBMDList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_pemeliharaan_bmd', id, `Pencatatan pemeliharaan aset ${pmh.nama_barang}`);
  };

  const updatePemeliharaanBMD = (id: string, pmh: Partial<PemeliharaanBMD>) => {
    setPemeliharaanBMDList((prev) => prev.map((p) => (p.id_pemeliharaan === id ? { ...p, ...pmh } : p)));
    logActivity('UPDATE', 'tbl_pemeliharaan_bmd', id, `Memperbarui pemeliharaan aset BMD ID ${id}`);
  };

  const deletePemeliharaanBMD = (id: string) => {
    setPemeliharaanBMDList((prev) => prev.filter((p) => p.id_pemeliharaan !== id));
    logActivity('DELETE', 'tbl_pemeliharaan_bmd', id, `Menghapus pemeliharaan aset BMD ID ${id}`);
  };

  const addInventarisasiBMD = (inv: Omit<InventarisasiBMD, 'id_inventaris'>) => {
    const id = createRecordId('INV');
    const newRecord: InventarisasiBMD = {
      ...inv,
      id_inventaris: id
    };
    setInventarisasiBMDList((prev) => [newRecord, ...prev]);
    // Sinkron kondisi aktual ke master barang
    setBmdList((prev) => prev.map((b) => (b.id_bmd === inv.id_bmd ? { ...b, kondisi: inv.kondisi_aktual } : b)));
    logActivity('INSERT', 'tbl_inventarisasi_bmd', id, `Sensus inventarisasi aset ${inv.nama_barang} kondisi ${inv.kondisi_aktual}`);
  };

  const deleteInventarisasiBMD = (id: string) => {
    setInventarisasiBMDList((prev) => prev.filter((i) => i.id_inventaris !== id));
    logActivity('DELETE', 'tbl_inventarisasi_bmd', id, `Menghapus riwayat inventarisasi ID ${id}`);
  };

  const updateInventarisasiBMD = (id: string, inv: Partial<InventarisasiBMD>) => {
    setInventarisasiBMDList((prev) => prev.map((i) => i.id_inventaris === id ? { ...i, ...inv } : i));
    if (inv.id_bmd && inv.kondisi_aktual) {
      setBmdList((prev) => prev.map((b) => b.id_bmd === inv.id_bmd ? { ...b, kondisi: inv.kondisi_aktual! } : b));
    }
    logActivity('UPDATE', 'tbl_inventarisasi_bmd', id, `Memperbarui inventarisasi ID ${id}`);
  };

  // =========================================================================
  // CRUD METHODS: SEKRETARIAT - PROGRAM & KEUANGAN
  // =========================================================================
  const addProgram = (prg: Omit<ProgramDispora, 'id_program'>) => {
    const id = createRecordId('PRG');
    const newRecord: ProgramDispora = {
      ...prg,
      id_program: id,
      kode_program: prg.kode_program?.trim() || `PRG.0${programList.length + 1}`,
      tahun: Number(prg.tahun) || 2026,
      target: Number(prg.target) || 100,
      realisasi: Number(prg.realisasi) || 0,
      satuan: prg.satuan?.trim() || 'Kegiatan',
      anggaran_pagu: Number(prg.anggaran_pagu) || 0,
      status: prg.status || 'Berjalan'
    };
    setProgramList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_program', id, `Mendaftarkan program kerja: ${prg.nama_program}`);
  };

  const updateProgram = (id: string, prg: Partial<ProgramDispora>) => {
    setProgramList((prev) => prev.map((p) => (p.id_program === id ? { ...p, ...prg } : p)));
    if (prg.nama_program) {
      const relatedIds = anggaranList.filter((a) => a.id_program === id).map((a) => a.id_anggaran);
      setAnggaranList((prev) => prev.map((a) => a.id_program === id ? { ...a, nama_program: prg.nama_program! } : a));
      setRealisasiKeuanganList((prev) => prev.map((r) => relatedIds.includes(r.id_anggaran) ? { ...r, nama_program: prg.nama_program! } : r));
    }
    logActivity('UPDATE', 'tbl_program', id, `Memperbarui capaian program ID ${id}`);
  };

  const deleteProgram = (id: string) => {
    setProgramList((prev) => prev.filter((p) => p.id_program !== id));
    logActivity('DELETE', 'tbl_program', id, `Menghapus program ID ${id}`);
  };

  const addTargetProgram = (tgt: Omit<TargetProgram, 'id_target'>) => {
    const id = createRecordId('TGT');
    const newRecord: TargetProgram = {
      ...tgt,
      id_target: id
    };
    setTargetProgramList((prev) => [...prev, newRecord]);
    logActivity('INSERT', 'tbl_target_program', id, `Menetapkan target program: ${tgt.indikator}`);
  };

  const deleteTargetProgram = (id: string) => {
    setTargetProgramList((prev) => prev.filter((t) => t.id_target !== id));
    logActivity('DELETE', 'tbl_target_program', id, `Menghapus target program ID ${id}`);
  };

  const addAnggaran = (ang: Omit<AnggaranKeuangan, 'id_anggaran'>) => {
    const id = createRecordId('ANG');
    const newRecord: AnggaranKeuangan = {
      ...ang,
      id_anggaran: id
    };
    setAnggaranList((prev) => [newRecord, ...prev]);
    logActivity('INSERT', 'tbl_anggaran', id, `Alokasi pagu anggaran: ${ang.kegiatan} (Rp ${(ang.pagu || 0).toLocaleString('id-ID')})`);
  };

  const updateAnggaran = (id: string, ang: Partial<AnggaranKeuangan>) => {
    setAnggaranList((prev) => prev.map((a) => (a.id_anggaran === id ? { ...a, ...ang } : a)));
    if (ang.nama_program || ang.kegiatan) {
      setRealisasiKeuanganList((prev) => prev.map((r) => r.id_anggaran === id ? {
        ...r,
        nama_program: ang.nama_program || r.nama_program,
        kegiatan: ang.kegiatan || r.kegiatan
      } : r));
    }
    logActivity('UPDATE', 'tbl_anggaran', id, `Memperbarui pagu/realisasi anggaran ID ${id}`);
  };

  const deleteAnggaran = (id: string) => {
    setAnggaranList((prev) => prev.filter((a) => a.id_anggaran !== id));
    logActivity('DELETE', 'tbl_anggaran', id, `Menghapus entri anggaran ID ${id}`);
  };

  const addRealisasiKeuangan = (rls: Omit<RealisasiKeuangan, 'id_realisasi'>) => {
    const id = createRecordId('RLS');
    const newRecord: RealisasiKeuangan = {
      ...rls,
      id_realisasi: id
    };
    setRealisasiKeuanganList((prev) => [newRecord, ...prev]);
    // Tambah nilai realisasi pada anggaran terkait
    setAnggaranList((prev) =>
      prev.map((a) => (a.id_anggaran === rls.id_anggaran ? { ...a, realisasi: (a.realisasi || 0) + (rls.nilai_realisasi || 0) } : a))
    );
    logActivity('INSERT', 'tbl_realisasi_keuangan', id, `Pencairan SP2D realisasi Rp ${(rls.nilai_realisasi || 0).toLocaleString('id-ID')}`);
  };

  const updateRealisasiKeuangan = (id: string, changes: Partial<RealisasiKeuangan>) => {
    const current = realisasiKeuanganList.find((item) => item.id_realisasi === id);
    if (!current) return;
    const updated = { ...current, ...changes };
    setRealisasiKeuanganList((prev) => prev.map((item) => item.id_realisasi === id ? updated : item));
    setAnggaranList((prev) => prev.map((anggaran) => {
      const oldValue = anggaran.id_anggaran === current.id_anggaran ? current.nilai_realisasi : 0;
      const newValue = anggaran.id_anggaran === updated.id_anggaran ? updated.nilai_realisasi : 0;
      return oldValue || newValue
        ? { ...anggaran, realisasi: Math.max(0, (anggaran.realisasi || 0) - oldValue + newValue) }
        : anggaran;
    }));
    logActivity('UPDATE', 'tbl_realisasi_keuangan', id, `Memperbarui realisasi SP2D ID ${id}`);
  };

  const deleteRealisasiKeuangan = (id: string) => {
    const item = realisasiKeuanganList.find((r) => r.id_realisasi === id);
    if (item) {
      setAnggaranList((prev) =>
        prev.map((a) => (a.id_anggaran === item.id_anggaran ? { ...a, realisasi: Math.max(0, a.realisasi - item.nilai_realisasi) } : a))
      );
    }
    setRealisasiKeuanganList((prev) => prev.filter((r) => r.id_realisasi !== id));
    logActivity('DELETE', 'tbl_realisasi_keuangan', id, `Menghapus bukti realisasi keuangan ID ${id}`);
  };

  // =========================================================================
  // CRUD METHODS: UNIT PELAKSANA
  // =========================================================================
  const addSarana = async (sar: Omit<SaranaPrasarana, 'id_sarana'>) => {
    try {
      const res = await api.createSarana(sar);
      if (res.status === 'success') {
        const newRecord = res.data;
        setSaranaList((prev) => [...prev, newRecord]);
        logActivity('INSERT', 'tbl_sarana_prasarana', newRecord.id_sarana, `Registrasi fasilitas sarana olahraga: ${newRecord.nama_fasilitas}`);
      }
    } catch (err) {
      console.error('Gagal menambah sarana:', err);
      alert('Gagal menyimpan fasilitas sarana ke server.');
    }
  };

  const updateSarana = async (id: string, sar: Partial<SaranaPrasarana>) => {
    try {
      const res = await api.updateSarana(id, sar);
      if (res.status === 'success') {
        setSaranaList((prev) => prev.map((s) => (s.id_sarana === id ? { ...s, ...res.data } : s)));
        logActivity('UPDATE', 'tbl_sarana_prasarana', id, `Memperbarui data sarana olahraga ID ${id}`);
      }
    } catch (err) {
      console.error('Gagal memperbarui sarana:', err);
      alert('Gagal memperbarui data fasilitas ke server.');
    }
  };

  const deleteSarana = async (id: string) => {
    try {
      const res = await api.deleteSarana(id);
      if (res.status === 'success') {
        setSaranaList((prev) => prev.filter((s) => s.id_sarana !== id));
        logActivity('DELETE', 'tbl_sarana_prasarana', id, `Menghapus sarana olahraga ID ${id}`);
      }
    } catch (err) {
      console.error('Gagal menghapus sarana:', err);
      alert('Gagal menghapus data fasilitas ke server.');
    }
  };

  const checkJadwalBentrok = (
    id_sarana: string,
    tanggal: string,
    jam_mulai: string,
    jam_selesai: string,
    excludeId?: string
  ): boolean => {
    const activeBookings = peminjamanList.filter(
      (p) =>
        p.id_sarana === id_sarana &&
        p.tanggal === tanggal &&
        p.id_peminjaman !== excludeId &&
        !['Ditolak', 'Dibatalkan', 'Selesai'].includes(p.status)
    );

    for (const b of activeBookings) {
      if (jam_mulai < b.jam_selesai && jam_selesai > b.jam_mulai) {
        return true;
      }
    }
    return false;
  };

  const addPeminjaman = async (pmj: Omit<PeminjamanSarana, 'id_peminjaman' | 'created_at'>) => {
    // Pengecekan kondisi sarana apakah dalam pemeliharaan
    const targetSarana = saranaList.find((s) => s.id_sarana === pmj.id_sarana);
    if (targetSarana && targetSarana.status === 'Dalam Pemeliharaan') {
      return {
        success: false,
        message: `Fasilitas "${targetSarana.nama_fasilitas}" saat ini berstatus DALAM PEMELIHARAAN dan belum dapat diajukan peminjaman.`
      };
    }

    if (checkJadwalBentrok(pmj.id_sarana, pmj.tanggal, pmj.jam_mulai, pmj.jam_selesai)) {
      return {
        success: false,
        message: `Jadwal bertabrakan! Fasilitas "${pmj.nama_sarana}" telah terjadwal untuk kegiatan lain pada tanggal ${pmj.tanggal} jam ${pmj.jam_mulai} - ${pmj.jam_selesai}.`
      };
    }

    try {
      const response = await api.createPeminjaman(toPeminjamanPayload(pmj));
      const newRecord = mapPeminjamanApi(response.data);
      setPeminjamanList((prev) => [newRecord, ...prev]);
      logActivity('INSERT', 'tbl_peminjaman_sarana', newRecord.id_peminjaman, `Pengajuan peminjaman ${pmj.nama_sarana} oleh ${pmj.nama_pemohon}`);
      return { success: true, message: 'Pengajuan peminjaman sarana berhasil disimpan ke server.' };
    } catch (error) {
      console.error('Gagal menambah peminjaman:', error);
      return { success: false, message: error instanceof Error ? error.message : 'Gagal menyimpan peminjaman ke server.' };
    }
  };

  const updatePeminjaman = async (id: string, pmj: Partial<PeminjamanSarana>) => {
    const current = peminjamanList.find((item) => item.id_peminjaman === id);
    if (!current) return { success: false, message: 'Data peminjaman tidak ditemukan.' };
    try {
      const response = await api.updatePeminjaman(id, toPeminjamanPayload({ ...current, ...pmj }));
      setPeminjamanList((prev) => prev.map((p) => (p.id_peminjaman === id ? mapPeminjamanApi(response.data) : p)));
      logActivity('UPDATE', 'tbl_peminjaman_sarana', id, `Memperbarui data peminjaman sarana ID ${id}`);
      return { success: true, message: 'Peminjaman berhasil diperbarui.' };
    } catch (error) {
      console.error('Gagal memperbarui peminjaman:', error);
      return { success: false, message: error instanceof Error ? error.message : 'Gagal memperbarui peminjaman.' };
    }
  };

  const deletePeminjaman = async (id: string) => {
    try {
      await api.deletePeminjaman(id);
      setPeminjamanList((prev) => prev.filter((p) => p.id_peminjaman !== id));
      logActivity('DELETE', 'tbl_peminjaman_sarana', id, `Menghapus permohonan peminjaman sarana ID ${id}`);
    } catch (error) {
      console.error('Gagal menghapus peminjaman:', error);
      alert(error instanceof Error ? error.message : 'Gagal menghapus peminjaman dari server.');
    }
  };

  const verifikasiPeminjaman = async (
    id: string,
    status: PeminjamanSarana['status'],
    note?: string
  ) => {
    try {
      // Map status ke format Laravel enum
      const normalizedStatus = String(status).toLowerCase();
      const apiStatus: PeminjamanApi['status'] =
        normalizedStatus === 'disetujui' ? 'disetujui' :
        normalizedStatus === 'ditolak' ? 'ditolak' :
        normalizedStatus === 'dibatalkan' ? 'dibatalkan' :
        normalizedStatus === 'selesai' ? 'selesai' : 'menunggu_verifikasi';
      
      const res = await api.updatePeminjamanStatus(id, apiStatus, note || '');
      if (res.status === 'success') {
        setPeminjamanList((prev) =>
          prev.map((p) =>
            p.id_peminjaman === id
              ? {
                  ...p,
                  status,
                  verified_by: `${currentUser.nama} (${currentUser.jabatan})`,
                  verified_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
                  verification_note: note || p.verification_note
                }
              : p
          )
        );
        logActivity('UPDATE', 'tbl_peminjaman_sarana', id, `Verifikasi pengajuan peminjaman API ID ${id} menjadi status: ${status}`);
      }
    } catch (err) {
      console.error('Gagal verifikasi peminjaman:', err);
      alert('Gagal menyimpan status ke server.');
    }
  };

  const verifikasiPembayaranPeminjaman = async (id: string, status: 'VERIFIED' | 'FAILED' = 'VERIFIED') => {
    try {
      const response = await api.verifyPeminjamanPayment(id, status);
      if (response.status === 'success') {
        setPeminjamanList((prev) => prev.map((item) => item.id_peminjaman === id
          ? { ...item, payment_status: status }
          : item));
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Gagal memverifikasi pembayaran.');
    }
  };

  const addPemeliharaanSarana = (pmh: Omit<PemeliharaanSarana, 'id_pemeliharaan'>) => {
    const id = createRecordId('PMS');
    const newRecord: PemeliharaanSarana = {
      ...pmh,
      id_pemeliharaan: id
    };
    setPemeliharaanSaranaList((prev) => [newRecord, ...prev]);

    // Jika status pemeliharaan masih aktif, otomatis set status sarana menjadi 'Dalam Pemeliharaan'
    if (['Dilaporkan', 'Diproses'].includes(pmh.status)) {
      setSaranaList((prev) =>
        prev.map((s) => (s.id_sarana === pmh.id_sarana ? { ...s, status: 'Dalam Pemeliharaan' } : s))
      );
    }
    logActivity('INSERT', 'tbl_pemeliharaan_sarana', id, `Laporan pemeliharaan sarana: ${pmh.nama_sarana}`);
  };

  const updatePemeliharaanSarana = (id: string, pmh: Partial<PemeliharaanSarana>) => {
    setPemeliharaanSaranaList((prev) => {
      const updatedList = prev.map((p) => (p.id_pemeliharaan === id ? { ...p, ...pmh } : p));
      const currentItem = updatedList.find((p) => p.id_pemeliharaan === id);
      if (currentItem) {
        if (currentItem.status === 'Selesai') {
          // Periksa apakah sarana masih memiliki pemeliharaan aktif lain
          const stillActive = updatedList.some(
            (p) => p.id_sarana === currentItem.id_sarana && p.id_pemeliharaan !== id && ['Dilaporkan', 'Diproses'].includes(p.status)
          );
          if (!stillActive) {
            setSaranaList((sPrev) =>
              sPrev.map((s) => (s.id_sarana === currentItem.id_sarana ? { ...s, status: 'Tersedia' } : s))
            );
          }
        } else if (['Dilaporkan', 'Diproses'].includes(currentItem.status)) {
          setSaranaList((sPrev) =>
            sPrev.map((s) => (s.id_sarana === currentItem.id_sarana ? { ...s, status: 'Dalam Pemeliharaan' } : s))
          );
        }
      }
      return updatedList;
    });
    logActivity('UPDATE', 'tbl_pemeliharaan_sarana', id, `Memperbarui pemeliharaan sarana ID ${id}`);
  };

  const deletePemeliharaanSarana = (id: string) => {
    setPemeliharaanSaranaList((prev) => prev.filter((p) => p.id_pemeliharaan !== id));
    logActivity('DELETE', 'tbl_pemeliharaan_sarana', id, `Menghapus pemeliharaan sarana ID ${id}`);
  };


  return (
    <AppContext.Provider
      value={protectMutations({
        currentUser,
        users,
        currentRole,
        switchUser,
        setRole,
        activePeriode,
        setActivePeriode,
        availablePeriodes,
        databaseSyncStatus,
        databaseLastSyncedAt,
        databaseSyncMessage,
        retryDatabaseSync,
        resolveDatabaseConflict,
        downloadDatabaseDraft,
        caborList,
        pemudaList,
        prestasiList,
        kegiatanList,
        kegiatanOlahragaList,
        monevList,
        dokumentasiList,
        laporanList,
        logList,
        auditLogs: logList,
        thresholds,
        setThresholds,
        updateThresholds: setThresholds,
        addPemuda,
        updatePemuda,
        deletePemuda,
        addPrestasi,
        updatePrestasi,
        deletePrestasi,
        addKegiatan,
        updateKegiatan,
        deleteKegiatan,
        addKegiatanOlahraga,
        updateKegiatanOlahraga,
        deleteKegiatanOlahraga,
        addMonev,
        updateMonev,
        deleteMonev,
        addDokumentasi,
        deleteDokumentasi,
        addLaporan,
        deleteLaporan,
        addUser,
        updateUser,
        // Sekretariat collections & methods
        suratMasukList,
        suratKeluarList,
        disposisiList,
        agendaAdministrasiList,
        dokumenUmumList,
        pegawaiList,
        cutiList,
        suratTugasList,
        pelatihanList,
        bmdList,
        mutasiBMDList,
        pemeliharaanBMDList,
        inventarisasiBMDList,
        programList,
        targetProgramList,
        anggaranList,
        realisasiKeuanganList,
        addSuratMasuk,
        updateSuratMasuk,
        deleteSuratMasuk,
        addSuratKeluar,
        updateSuratKeluar,
        deleteSuratKeluar,
        addDisposisi,
        updateDisposisi,
        deleteDisposisi,
        addAgendaAdministrasi,
        updateAgendaAdministrasi,
        deleteAgendaAdministrasi,
        addDokumenUmum,
        updateDokumenUmum,
        deleteDokumenUmum,
        addPegawai,
        updatePegawai,
        deletePegawai,
        addCuti,
        updateCuti,
        deleteCuti,
        addSuratTugas,
        updateSuratTugas,
        deleteSuratTugas,
        addPelatihan,
        updatePelatihan,
        deletePelatihan,
        addBMD,
        updateBMD,
        deleteBMD,
        addMutasiBMD,
        updateMutasiBMD,
        deleteMutasiBMD,
        addPemeliharaanBMD,
        updatePemeliharaanBMD,
        deletePemeliharaanBMD,
        addInventarisasiBMD,
        updateInventarisasiBMD,
        deleteInventarisasiBMD,
        addProgram,
        updateProgram,
        deleteProgram,
        addTargetProgram,
        deleteTargetProgram,
        addAnggaran,
        updateAnggaran,
        deleteAnggaran,
        addRealisasiKeuangan,
        updateRealisasiKeuangan,
        deleteRealisasiKeuangan,
        // Unit Pelaksana collections & methods
        saranaList,
        peminjamanList,
        pemeliharaanSaranaList,
        checkJadwalBentrok,
        addSarana,
        updateSarana,
        deleteSarana,
        addPeminjaman,
        updatePeminjaman,
        deletePeminjaman,
        verifikasiPeminjaman,
        verifikasiPembayaranPeminjaman,
        addPemeliharaanSarana,
        updatePemeliharaanSarana,
        deletePemeliharaanSarana,
        logActivity
      }, authenticatedUser?.role)}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
