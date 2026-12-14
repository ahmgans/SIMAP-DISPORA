import React, { useState } from 'react';
import { KeyRound, LoaderCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ApiError } from '../../services/api';

interface PasswordChangeViewProps {
  compact?: boolean;
}

export const PasswordChangeView: React.FC<PasswordChangeViewProps> = ({ compact = false }) => {
  const { changePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (password !== confirmation) {
      setError('Konfirmasi password baru tidak sama.');
      return;
    }

    setSaving(true);
    try {
      await changePassword(currentPassword, password, confirmation);
      setCurrentPassword('');
      setPassword('');
      setConfirmation('');
      setMessage('Password berhasil diganti. Semua sesi lama sudah dicabut.');
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Password gagal diperbarui.');
    } finally {
      setSaving(false);
    }
  };

  const card = (
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
      <div className="mb-5 flex items-start gap-3">
        <div className="rounded-xl bg-blue-50 p-2 text-blue-700"><ShieldCheck className="h-5 w-5" /></div>
        <div>
          <h2 className="font-bold text-slate-900">Ganti Password</h2>
          <p className="mt-1 text-xs text-slate-500">Minimal 12 karakter, berisi huruf besar, huruf kecil, angka, dan simbol.</p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-3">
        <input type="password" autoComplete="current-password" required maxLength={255} value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)} placeholder="Password saat ini"
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="password" autoComplete="new-password" required minLength={12} maxLength={255} value={password}
          onChange={(event) => setPassword(event.target.value)} placeholder="Password baru"
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="password" autoComplete="new-password" required minLength={12} maxLength={255} value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)} placeholder="Ulangi password baru"
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500" />

        {error && <p role="alert" className="rounded-lg bg-rose-50 p-2 text-xs text-rose-700">{error}</p>}
        {message && <p className="rounded-lg bg-emerald-50 p-2 text-xs text-emerald-700">{message}</p>}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60">
            {saving ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            Simpan Password
          </button>
        </div>
      </form>
    </div>
  );

  if (compact) return card;
  return <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5">{card}</div>;
};
