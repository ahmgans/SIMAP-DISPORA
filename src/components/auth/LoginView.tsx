import React, { FormEvent, useState } from 'react';
import { Eye, EyeOff, Loader2, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ApiError } from '../../services/api';
import logoDispora from '../../../assets/logo-dispora-kota-cirebon.png';

export const LoginView: React.FC = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(username.trim(), password);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Login gagal. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-900 sm:px-6">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="absolute -bottom-44 -right-32 h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl lg:grid-cols-[1.05fr_0.95fr]">
          <section className="hidden bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="w-full max-w-[280px] px-4 py-3">
                <img
                  src={logoDispora}
                  alt="Logo Dinas Pemuda dan Olahraga Kota Cirebon"
                  className="h-24 w-full object-contain"
                />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.24em] text-blue-200">Pemerintah Kota Cirebon</p>
              <h1 className="mt-3 text-4xl font-black leading-tight">SIMAP<br />DISPORA</h1>
              <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100/80">Sistem Informasi Monitoring dan Analisis Pemuda & Olahraga Kota Cirebon.</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-300" />
              <p className="text-xs leading-5 text-blue-50">Akses dilindungi autentikasi dan hak akses berbasis peran.</p>
            </div>
          </section>

          <section className="p-6 sm:p-10 lg:p-12">
            <div className="mb-8 lg:hidden">
              <div className="flex items-center gap-4">
                <img
                  src={logoDispora}
                  alt="Logo Dinas Pemuda dan Olahraga Kota Cirebon"
                  className="h-14 w-28 shrink-0 object-contain"
                />
                <div className="border-l border-slate-200 pl-4"><p className="font-black text-slate-900">SIMAP</p><p className="text-[10px] uppercase tracking-wider text-slate-500">Kota Cirebon</p></div>
              </div>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Portal internal</p>
            <h2 className="mt-2 text-2xl font-black text-slate-900">Selamat datang kembali</h2>
            <p className="mt-2 text-sm text-slate-500">Masukkan akun resmi Anda untuk membuka dashboard.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block text-xs font-bold text-slate-700">
                Username atau email
                <div className="relative mt-2">
                  <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input autoFocus required autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Masukkan username" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100" />
                </div>
              </label>

              <label className="block text-xs font-bold text-slate-700">
                Password
                <div className="relative mt-2">
                  <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input required type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Masukkan password" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-11 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700" aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>

              {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs leading-5 text-rose-700">{error}</div>}

              <button type="submit" disabled={isSubmitting || !username.trim() || !password} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Memverifikasi akun...' : 'Masuk ke SIMAP'}
              </button>
            </form>

            <div className="mt-8 border-t border-slate-100 pt-5 text-center text-[11px] leading-5 text-slate-400">© {new Date().getFullYear()} Dinas Pemuda dan Olahraga Kota Cirebon</div>
          </section>
        </div>
      </div>
    </main>
  );
};
