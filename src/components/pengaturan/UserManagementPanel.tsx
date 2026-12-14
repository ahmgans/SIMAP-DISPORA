import React, { useEffect, useState } from 'react';
import { LoaderCircle, Pencil, Plus, Trash2, UserRoundCog, X } from 'lucide-react';
import { ApiError, ManagedUser, UserWritePayload, api } from '../../services/api';

const emptyForm: UserWritePayload = {
  name: '', username: '', email: '', nip: '', jabatan: '', role: 'pimpinan',
  password: '', password_confirmation: '',
};

export const UserManagementPanel: React.FC = () => {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [form, setForm] = useState<UserWritePayload>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    setError('');
    try {
      setUsers((await api.getUsers()).data);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Daftar akun gagal dimuat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadUsers(); }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setIsOpen(true);
  };

  const openEdit = (user: ManagedUser) => {
    setEditingId(user.id);
    setForm({
      name: user.name, username: user.username, email: user.email,
      nip: user.nip || '', jabatan: user.jabatan || '', role: user.role,
      password: '', password_confirmation: '',
    });
    setError('');
    setIsOpen(true);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) await api.updateUser(editingId, form);
      else await api.createUser(form);
      setIsOpen(false);
      await loadUsers();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Akun gagal disimpan.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (user: ManagedUser) => {
    if (!window.confirm(`Hapus akun ${user.name}? Tindakan ini mencabut seluruh sesi akun tersebut.`)) return;
    setError('');
    try {
      await api.deleteUser(user.id);
      await loadUsers();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Akun gagal dihapus.');
    }
  };

  const set = (field: keyof UserWritePayload, value: string) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <div className="flex items-center justify-between border-b border-slate-100 p-4">
        <div className="flex items-center gap-2">
          <UserRoundCog className="h-5 w-5 text-blue-600" />
          <div><h3 className="text-sm font-bold text-slate-900">Manajemen Akun</h3><p className="text-[11px] text-slate-500">CRUD akun hanya untuk administrator.</p></div>
        </div>
        <button onClick={openCreate} className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700"><Plus className="h-4 w-4" /> Tambah Akun</button>
      </div>

      {error && <p role="alert" className="m-4 rounded-lg bg-rose-50 p-2 text-xs text-rose-700">{error}</p>}
      {loading ? <LoaderCircle className="mx-auto my-8 h-6 w-6 animate-spin text-blue-600" /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-slate-50 text-slate-600"><tr><th className="px-4 py-3">Nama / Username</th><th className="px-4 py-3">Role</th><th className="px-4 py-3 text-right">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => <tr key={user.id}>
                <td className="px-4 py-3"><div className="font-semibold text-slate-900">{user.name}</div><div className="text-slate-500">{user.username} · {user.email}</div></td>
                <td className="px-4 py-3 capitalize">{user.role}</td>
                <td className="px-4 py-3"><div className="flex justify-end gap-2"><button onClick={() => openEdit(user)} aria-label={`Ubah ${user.name}`} className="rounded-lg border p-2 text-blue-700 hover:bg-blue-50"><Pencil className="h-4 w-4" /></button><button onClick={() => void remove(user)} aria-label={`Hapus ${user.name}`} className="rounded-lg border p-2 text-rose-700 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button></div></td>
              </tr>)}
            </tbody>
          </table>
        </div>
      )}

      {isOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
        <form onSubmit={submit} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between"><h3 className="font-bold text-slate-900">{editingId ? 'Ubah Akun' : 'Tambah Akun'}</h3><button type="button" onClick={() => setIsOpen(false)}><X className="h-5 w-5" /></button></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input required maxLength={255} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Nama lengkap" className="rounded-xl border px-3 py-2 text-sm" />
            <input required maxLength={80} value={form.username} onChange={(e) => set('username', e.target.value)} placeholder="Username" className="rounded-xl border px-3 py-2 text-sm" />
            <input type="email" required maxLength={255} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="Email" className="rounded-xl border px-3 py-2 text-sm" />
            <select value={form.role} onChange={(e) => set('role', e.target.value)} className="rounded-xl border px-3 py-2 text-sm"><option value="admin">Administrator</option><option value="pimpinan">Pimpinan (read-only)</option></select>
            <input maxLength={30} value={form.nip} onChange={(e) => set('nip', e.target.value)} placeholder="NIP (opsional)" className="rounded-xl border px-3 py-2 text-sm" />
            <input maxLength={255} value={form.jabatan} onChange={(e) => set('jabatan', e.target.value)} placeholder="Jabatan (opsional)" className="rounded-xl border px-3 py-2 text-sm" />
            <input type="password" required={!editingId} minLength={editingId ? undefined : 12} maxLength={255} value={form.password} onChange={(e) => set('password', e.target.value)} placeholder={editingId ? 'Password baru (opsional)' : 'Password'} className="rounded-xl border px-3 py-2 text-sm" />
            <input type="password" required={!editingId || Boolean(form.password)} maxLength={255} value={form.password_confirmation} onChange={(e) => set('password_confirmation', e.target.value)} placeholder="Konfirmasi password" className="rounded-xl border px-3 py-2 text-sm" />
          </div>
          <p className="mt-3 text-[11px] text-slate-500">Password minimal 12 karakter dengan huruf besar, huruf kecil, angka, dan simbol.</p>
          <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setIsOpen(false)} className="rounded-xl border px-4 py-2 text-xs font-bold">Batal</button><button disabled={saving} type="submit" className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white disabled:opacity-60">{saving && <LoaderCircle className="h-4 w-4 animate-spin" />} Simpan</button></div>
        </form>
      </div>}
    </div>
  );
};
