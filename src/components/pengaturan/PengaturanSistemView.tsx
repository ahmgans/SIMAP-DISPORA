import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Settings,
  ShieldCheck,
  Users,
  Sliders,
  History,
  Check,
  AlertCircle,
  Database,
  Lock,
  UserCheck
} from 'lucide-react';
import { PasswordChangeView } from '../auth/PasswordChangeView';
import { UserManagementPanel } from './UserManagementPanel';

export const PengaturanSistemView: React.FC = () => {
  const { thresholds, setThresholds, updateThresholds, logList, auditLogs } = useApp();
  const { user, logout } = useAuth();
  const currentRole = user?.role || 'pimpinan';

  const logsToDisplay = auditLogs || logList || [];
  const applyThresholds = setThresholds || updateThresholds;

  const [tinggiVal, setTinggiVal] = useState(thresholds?.keaktifanTinggi ?? 40);
  const [sedangVal, setSedangVal] = useState(thresholds?.keaktifanSedang ?? 25);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleRoleChange = (role: 'admin' | 'pimpinan') => {
    if (role !== currentRole) void logout().catch(() => undefined);
  };

  const handleSaveThresholds = (e: React.FormEvent) => {
    e.preventDefault();
    if (tinggiVal <= sedangVal) {
      alert('Threshold batas tinggi harus lebih besar daripada batas sedang.');
      return;
    }
    if (applyThresholds) {
      applyThresholds({
        ...thresholds,
        keaktifanTinggi: tinggiVal,
        keaktifanSedang: sedangVal
      });
    }
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
              Konfigurasi & Keamanan
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            Pengaturan Sistem, Parameter Analisis & Audit Trail
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manajemen hak akses role, batas threshold evaluasi keaktifan, dan riwayat aktivitas audit keamanan
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Role & Access Management */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">Hak Akses & Simulasi Role Pengguna</h3>
              <p className="text-[11px] text-slate-500">
                Untuk berganti peran, login ulang dengan akun Admin atau Pimpinan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => handleRoleChange('admin')}
              disabled={currentRole === 'admin'}
              className={`p-4 rounded-xl border text-left transition-all ${
                currentRole === 'admin'
                  ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900">Administrator DISPORA</span>
                {currentRole === 'admin' && <UserCheck className="w-4 h-4 text-blue-600" />}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Akses penuh: Tambah, Ubah, Hapus data kegiatan, pemuda, monev, prestasi, serta konfigurasi sistem.
              </p>
            </button>

            <button
              onClick={() => handleRoleChange('pimpinan')}
              disabled={currentRole === 'pimpinan'}
              className={`p-4 rounded-xl border text-left transition-all ${
                currentRole === 'pimpinan'
                  ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900">Pimpinan / Kepala Dinas</span>
                {currentRole === 'pimpinan' && <UserCheck className="w-4 h-4 text-emerald-600" />}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Akses eksekutif (Read-Only): Akses dashboard, peta spasial, analisis statistik komparasi, dan ekspor/cetak laporan resmi.
              </p>
            </button>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-800">Prinsip Keamanan & Privasi Data:</div>
            <ul className="list-disc list-inside space-y-0.5 text-[11px]">
              <li>Tidak menyimpan NIK privat atau alamat sensitif warga.</li>
              <li>Password akun di-hash menggunakan standar bcrypt 12 rounds.</li>
              <li>Setiap mutasi data dicatat ke dalam tabel tbl_log_aktivitas.</li>
            </ul>
          </div>
        </div>

        {/* Dynamic Classification Thresholds */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">Parameter Batas Klasifikasi Keaktifan</h3>
              <p className="text-[11px] text-slate-500">
                Atur threshold persentase untuk indikator 'Tinggi', 'Sedang', dan 'Rendah'
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveThresholds} className="space-y-4 pt-2 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Batas Kategori Tinggi (≥ %)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={tinggiVal}
                    onChange={(e) => setTinggiVal(parseInt(e.target.value) || 40)}
                    disabled={currentRole !== 'admin'}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold text-slate-900"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 font-bold">%</span>
                </div>
                <span className="text-[10px] text-emerald-700 mt-1 block">
                  Nilai saat ini: ≥ {thresholds.keaktifanTinggi}% (Hijau)
                </span>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Batas Kategori Sedang (≥ %)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={sedangVal}
                    onChange={(e) => setSedangVal(parseInt(e.target.value) || 25)}
                    disabled={currentRole !== 'admin'}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-bold text-slate-900"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 font-bold">%</span>
                </div>
                <span className="text-[10px] text-amber-700 mt-1 block">
                  Nilai saat ini: {thresholds.keaktifanSedang}% s.d &lt; {thresholds.keaktifanTinggi}% (Kuning)
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600">
              <strong>Kategori Rendah (&lt; {sedangVal}%):</strong> Wilayah dengan tingkat keaktifan di bawah {sedangVal}% otomatis diberi penandaan Merah (Butuh Penguatan Program).
            </div>

            {currentRole === 'admin' ? (
              <div className="flex items-center justify-between pt-2">
                {saveSuccess ? (
                  <span className="text-xs font-semibold text-emerald-600 flex items-center space-x-1">
                    <Check className="w-4 h-4" />
                    <span>Threshold berhasil diperbarui!</span>
                  </span>
                ) : <span />}
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Parameter</span>
                </button>
              </div>
            ) : (
              <div className="text-[11px] text-slate-400 italic">
                *Hanya peran Administrator yang berwenang mengubah batas threshold indikator.
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PasswordChangeView compact />
        {currentRole === 'admin' ? <UserManagementPanel /> : (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Manajemen akun hanya tersedia untuk Administrator.
          </div>
        )}
      </div>

      {/* Audit Trail Logs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <History className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-bold text-slate-800">
              Audit Trail Log Aktivitas Sistem (tbl_log_aktivitas)
            </span>
          </div>
          <span className="text-[11px] text-slate-400">
            Perekaman otomatis setiap aksi create, update, delete
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Waktu (WIB)</th>
                <th className="py-2.5 px-4">Pengguna & Role</th>
                <th className="py-2.5 px-4">Aktivitas</th>
                <th className="py-2.5 px-4">Tabel Terkait</th>
                <th className="py-2.5 px-4">Rincian Operasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {logsToDisplay.map((log) => (
                <tr key={log.id_log} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 text-slate-500 whitespace-nowrap">{log.waktu}</td>
                  <td className="py-2.5 px-4 font-bold text-slate-800">
                    {log.nama_admin} ({log.role})
                  </td>
                  <td className="py-2.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.aktivitas.includes('INSERT')
                          ? 'bg-emerald-100 text-emerald-800'
                          : log.aktivitas.includes('UPDATE')
                          ? 'bg-blue-100 text-blue-800'
                          : log.aktivitas.includes('DELETE')
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {log.aktivitas}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">{log.tabel_target || (log as any).tabel_terkait || '-'}</td>
                  <td className="py-2.5 px-4 text-slate-700 font-sans text-xs">{log.deskripsi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
