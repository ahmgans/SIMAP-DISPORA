import React, { useState } from 'react';
import { X, Database, Copy, Check, Terminal, Share2, Layers } from 'lucide-react';
import { SQL_DATABASE_SCHEMA } from '../../data/sqlSchema';

interface SqlSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SqlSchemaModal: React.FC<SqlSchemaModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'erd' | 'sql' | 'laravel' | 'architecture'>('erd');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_DATABASE_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Arsitektur & Skema Database Relasional (MySQL)</h3>
              <p className="text-[11px] text-slate-400">
                Dokumentasi DDL, Foreign Key, dan Struktur Entitas Sistem DISPORA Kota Cirebon
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-2 px-6 pt-3 border-b border-slate-200 bg-slate-50 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('erd')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'erd'
                ? 'border-blue-600 text-blue-700 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Diagram Relasi ERD
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'sql'
                ? 'border-blue-600 text-blue-700 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            DDL SQL Schema (.sql)
          </button>
          <button
            onClick={() => setActiveTab('laravel')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeTab === 'laravel'
                ? 'border-blue-600 text-blue-700 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Laravel 11 REST API</span>
            <span className="px-1.5 py-0.2 bg-blue-100 text-blue-800 text-[10px] font-bold rounded">Baru</span>
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'architecture'
                ? 'border-blue-600 text-blue-700 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Alur & Arsitektur Sistem
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-700 text-xs">
          {activeTab === 'erd' && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <h4 className="font-bold text-blue-900 text-sm mb-1">
                  Struktur Relasi Entity Relationship Diagram (ERD)
                </h4>
                <p className="text-blue-800 text-[11px]">
                  Database dirancang dengan relasi referensial terstruktur untuk memisahkan data master, kegiatan lapangan, monitoring Monev, dan audit trail.
                </p>
              </div>

              {/* Visual ERD Blocks */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <div className="font-bold text-slate-900 border-b pb-1 mb-2 text-xs flex justify-between">
                    <span>tbl_admin</span>
                    <span className="text-[10px] bg-slate-100 px-1 rounded">PK: id_admin</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li>• nama, username, email</li>
                    <li>• password_hash, role (admin/pimpinan)</li>
                    <li>• jabatan, nip, created_at</li>
                  </ul>
                  <div className="mt-2 text-[10px] text-slate-400 border-t pt-1">
                    Relasi: 1 to Many ke tbl_kegiatan, tbl_monev, tbl_laporan, tbl_log
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-emerald-200 rounded-xl shadow-xs bg-emerald-50/20">
                  <div className="font-bold text-emerald-950 border-b border-emerald-100 pb-1 mb-2 text-xs flex justify-between">
                    <span>tbl_pemuda</span>
                    <span className="text-[10px] bg-emerald-100 px-1 rounded">PK: id_pemuda</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li>• kode_registrasi, nama_inisial</li>
                    <li>• kecamatan (5 Wilayah), kelurahan</li>
                    <li>• kelompok_usia, jenis_kelamin</li>
                    <li>• status_aktif, bidang_minat</li>
                    <li>• organisasi_komunitas, status_prestasi</li>
                  </ul>
                  <div className="mt-2 text-[10px] text-emerald-600 border-t border-emerald-100 pt-1">
                    Relasi: 1 to Many ke tbl_prestasi
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-amber-200 rounded-xl shadow-xs bg-amber-50/20">
                  <div className="font-bold text-amber-950 border-b border-amber-100 pb-1 mb-2 text-xs flex justify-between">
                    <span>tbl_prestasi</span>
                    <span className="text-[10px] bg-amber-100 px-1 rounded">PK: id_prestasi</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li>• id_pemuda (FK)</li>
                    <li>• nama_atlet_pemuda, kecamatan</li>
                    <li>• bidang, nama_prestasi, kejuaraan</li>
                    <li>• tingkat (Kota/Prov/Nas/Intl), tahun</li>
                  </ul>
                  <div className="mt-2 text-[10px] text-amber-700 border-t border-amber-100 pt-1">
                    Relasi: Many to 1 dari tbl_pemuda
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-indigo-200 rounded-xl shadow-xs bg-indigo-50/20">
                  <div className="font-bold text-indigo-950 border-b border-indigo-100 pb-1 mb-2 text-xs flex justify-between">
                    <span>tbl_kegiatan</span>
                    <span className="text-[10px] bg-indigo-100 px-1 rounded">PK: id_kegiatan</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li>• nama_kegiatan, bidang_utama</li>
                    <li>• kategori, id_cabor (FK), lokasi</li>
                    <li>• kecamatan, tgl_mulai, tgl_selesai</li>
                    <li>• jumlah_peserta, jumlah_peserta_pemuda</li>
                    <li>• status_kegiatan, hasil_kegiatan</li>
                  </ul>
                  <div className="mt-2 text-[10px] text-indigo-700 border-t border-indigo-100 pt-1">
                    Relasi: 1 to Many ke tbl_dokumentasi
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-teal-200 rounded-xl shadow-xs bg-teal-50/20">
                  <div className="font-bold text-teal-950 border-b border-teal-100 pb-1 mb-2 text-xs flex justify-between">
                    <span>tbl_monev</span>
                    <span className="text-[10px] bg-teal-100 px-1 rounded">PK: id_monev</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li>• periode, tahun, semester</li>
                    <li>• kecamatan, jumlah_pemuda_terdata</li>
                    <li>• jumlah_pemuda_aktif, berprestasi</li>
                    <li>• tingkat_keaktifan_pct (Virtual Column)</li>
                    <li>• temuan_lapangan, rekomendasi</li>
                  </ul>
                  <div className="mt-2 text-[10px] text-teal-700 border-t border-teal-100 pt-1">
                    Indikator Inti Monitoring Antar Periode
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <div className="font-bold text-slate-900 border-b pb-1 mb-2 text-xs flex justify-between">
                    <span>tbl_log_aktivitas</span>
                    <span className="text-[10px] bg-slate-100 px-1 rounded">PK: id_log</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li>• id_admin (FK), nama_admin, role</li>
                    <li>• aktivitas (INSERT, UPDATE, etc)</li>
                    <li>• tabel_target, id_target, deskripsi</li>
                    <li>• waktu, ip_address</li>
                  </ul>
                  <div className="mt-2 text-[10px] text-slate-400 border-t pt-1">
                    Audit Trail & Keamanan
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sql' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 flex items-center space-x-1.5">
                  <Terminal className="w-4 h-4 text-slate-500" />
                  <span>DDL Script MySQL 8.0 / MariaDB</span>
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin!' : 'Salin SQL'}</span>
                </button>
              </div>

              <pre className="p-4 bg-slate-950 text-emerald-300 font-mono text-[11px] rounded-xl overflow-x-auto border border-slate-800 max-h-96 leading-relaxed">
                {SQL_DATABASE_SCHEMA}
              </pre>
            </div>
          )}

          {activeTab === 'laravel' && (
            <div className="space-y-5">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-blue-900 text-sm">
                    Backend Headless Laravel 11 REST API (Direktori: /backend)
                  </h4>
                  <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] font-bold">
                    Sanctum + Service Layer
                  </span>
                </div>
                <p className="text-blue-800 text-[11px] mt-1">
                  Arsitektur backend murni REST API untuk SPA React, dilengkapi pemisahan controller & service, composite database indexing, role-based access control, serta kalkulasi statistik agregasi single query.
                </p>
              </div>

              {/* Endpoint Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 font-bold text-slate-800 text-xs flex justify-between items-center">
                  <span>Daftar Endpoint API Terintegrasi</span>
                  <span className="text-[10px] text-slate-500 font-normal">Base URL: http://localhost:8000/api</span>
                </div>
                <div className="divide-y divide-slate-100 text-[11px]">
                  <div className="px-4 py-2 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[10px]">POST</span>
                      <span className="font-mono text-slate-900">/api/login</span>
                    </div>
                    <span className="text-slate-500">Autentikasi akun & token bearer Sanctum</span>
                  </div>
                  <div className="px-4 py-2 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded text-[10px]">GET</span>
                      <span className="font-mono text-slate-900">/api/analytics/total-kegiatan</span>
                    </div>
                    <span className="text-slate-500">Komparasi bulan ini vs bulan lalu & persentase</span>
                  </div>
                  <div className="px-4 py-2 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded text-[10px]">GET</span>
                      <span className="font-mono text-slate-900">/api/analytics/partisipasi-per-kecamatan</span>
                    </div>
                    <span className="text-slate-500">Agregasi peserta per kecamatan (Bar Chart)</span>
                  </div>
                  <div className="px-4 py-2 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded text-[10px]">GET</span>
                      <span className="font-mono text-slate-900">/api/analytics/tren-bulanan</span>
                    </div>
                    <span className="text-slate-500">Tren partisipasi 12 bulan (Line Chart)</span>
                  </div>
                  <div className="px-4 py-2 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded text-[10px]">GET</span>
                      <span className="font-mono text-slate-900">/api/kegiatan</span>
                    </div>
                    <span className="text-slate-500">Data kegiatan terpaginasi dengan filter wilayah</span>
                  </div>
                  <div className="px-4 py-2 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-800 font-bold rounded text-[10px]">POST/PUT/DEL</span>
                      <span className="font-mono text-slate-900">/api/kegiatan/*</span>
                    </div>
                    <span className="text-rose-600 font-medium">Khusus Role: Admin (Proteksi RoleMiddleware)</span>
                  </div>
                </div>
              </div>

              {/* Terminal Quick Start */}
              <div className="bg-slate-900 text-slate-200 p-4 rounded-xl space-y-2 border border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-white">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span>Langkah Eksekusi di Terminal Backend</span>
                  </div>
                  <span className="text-[10px] text-slate-400">PHP 8.2+ & Composer</span>
                </div>
                <pre className="text-emerald-400 font-mono text-[11px] leading-relaxed bg-black/40 p-3 rounded-lg overflow-x-auto">
{`# 1. Pindah ke direktori backend & instal dependensi
cd backend && composer install

# 2. Setup environment & app key
cp .env.example .env && php artisan key:generate

# 3. Jalankan migrasi tabel & seeder data realistis Cirebon
php artisan migrate:fresh --seed

# 4. Jalankan server lokal
php artisan serve --port=8000`}
                </pre>
              </div>

              {/* Struktur File Codebase */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-[11px]">
                <h5 className="font-bold text-slate-900">Berkas Codebase yang Tersimpan di Workspace:</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-600 font-mono text-[10px]">
                  <div className="bg-white p-2 rounded border">📁 backend/app/Services/AnalyticsService.php</div>
                  <div className="bg-white p-2 rounded border">📁 backend/app/Http/Controllers/Api/</div>
                  <div className="bg-white p-2 rounded border">📁 backend/app/Http/Middleware/RoleMiddleware.php</div>
                  <div className="bg-white p-2 rounded border">📁 backend/app/Http/Requests/StoreKegiatanRequest.php</div>
                  <div className="bg-white p-2 rounded border">📁 backend/database/migrations/</div>
                  <div className="bg-white p-2 rounded border">📁 backend/database/seeders/DatabaseSeeder.php</div>
                  <div className="bg-white p-2 rounded border">📁 backend/routes/api.php</div>
                  <div className="bg-white p-2 rounded border">📁 src/services/api.ts (React Client)</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h4 className="font-bold text-slate-900 text-xs mb-2">
                  Alur Data & Pipeline Analisis
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700">
                  <span className="px-2.5 py-1 bg-white rounded-md border shadow-2xs">DATA LAPANGAN MONEV</span>
                  <span>➔</span>
                  <span className="px-2.5 py-1 bg-white rounded-md border shadow-2xs">INPUT / VALIDASI</span>
                  <span>➔</span>
                  <span className="px-2.5 py-1 bg-white rounded-md border shadow-2xs">DATABASE RELASIONAL</span>
                  <span>➔</span>
                  <span className="px-2.5 py-1 bg-white rounded-md border shadow-2xs">ENGINE STATISTIK</span>
                  <span>➔</span>
                  <span className="px-2.5 py-1 bg-white rounded-md border shadow-2xs">DASHBOARD & LAPORAN</span>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                <h5 className="font-bold text-xs text-slate-900">Spesifikasi Lingkungan Backend PHP/MySQL:</h5>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600">
                  <li><strong>Model-View-Controller (MVC):</strong> Model mengisolasi query database, Controller mengelola validasi & business logic statistik, View menampilkan dashboard.</li>
                  <li><strong>Security:</strong> Menggunakan prepared statements (PDO), password hashing bcrypt, session auth, dan role-based route guard.</li>
                  <li><strong>Data Privacy:</strong> Tidak menyimpan NIK, nomor HP, atau alamat rumah privat individu pemuda (sesuai regulasi perlindungan privasi kepemudaan).</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
