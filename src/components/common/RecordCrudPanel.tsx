import React, { useState } from 'react';
import { Edit, Plus, Trash2, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export type CrudValue = string | number | undefined;
export type CrudDraft = Record<string, CrudValue>;
export type CrudField = {
  key: string;
  label: string;
  required?: boolean;
  type?: 'text' | 'date' | 'time' | 'number' | 'file' | 'textarea';
  accept?: string;
  options?: { value: string; label: string }[];
};

type Props<T extends object> = {
  title: string;
  records: T[];
  idKey: keyof T & string;
  labelKey: keyof T & string;
  defaults: CrudDraft;
  fields: CrudField[];
  onAdd: (draft: CrudDraft) => boolean | void | Promise<boolean | void>;
  onUpdate: (id: string, draft: CrudDraft) => boolean | void | Promise<boolean | void>;
  onDelete: (id: string) => void | Promise<void>;
};

export function RecordCrudPanel<T extends object>({ title, records, idKey, labelKey, defaults, fields, onAdd, onUpdate, onDelete }: Props<T>) {
  const { user } = useAuth();
  const readOnly = user?.role !== 'admin';
  const [draft, setDraft] = useState<CrudDraft>(defaults);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const startAdd = () => { setDraft({ ...defaults }); setEditingId(null); setOpen(true); };
  const startEdit = (record: T) => {
    const values = Object.fromEntries(fields.map((field) => [field.key, (record as Record<string, CrudValue>)[field.key] ?? defaults[field.key]]));
    setDraft({ ...defaults, ...values });
    setEditingId(String(record[idKey]));
    setOpen(true);
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (readOnly) return;
    const result = await (editingId ? onUpdate(editingId, draft) : onAdd(draft));
    if (result === false) return;
    setOpen(false);
    setEditingId(null);
  };

  return <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 text-xs">
    <div className="flex items-center justify-between gap-3">
      <div><strong className="text-slate-900">Kelola {title}</strong><span className="text-slate-500 ml-2">{records.length} data</span></div>
      {!readOnly && <button type="button" onClick={startAdd} className="flex items-center gap-1 rounded-lg bg-blue-600 text-white px-3 py-2 font-semibold"><Plus className="w-3.5 h-3.5" /> Tambah</button>}
    </div>
    <div className="max-h-48 overflow-y-auto divide-y divide-slate-100">
      {records.length === 0 && <div className="py-3 text-slate-500">Belum ada data.</div>}
      {records.map((record) => <div key={String(record[idKey])} className="flex items-center justify-between gap-2 py-2">
        <div className="min-w-0"><strong className="text-slate-700 truncate block">{String(record[labelKey] || record[idKey])}</strong><span className="text-slate-400">{String(record[idKey])}</span></div>
        {!readOnly && <div className="flex gap-1 shrink-0">
          <button type="button" title={`Edit ${String(record[labelKey])}`} onClick={() => startEdit(record)} className="p-1.5 rounded text-blue-700 hover:bg-blue-50"><Edit className="w-4 h-4" /></button>
          <button type="button" title={`Hapus ${String(record[labelKey])}`} onClick={() => { if (window.confirm(`Hapus ${title}: ${String(record[labelKey])}?`)) void onDelete(String(record[idKey])); }} className="p-1.5 rounded text-rose-700 hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
        </div>}
      </div>)}
    </div>
    {open && <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b"><h3 className="font-bold text-sm">{editingId ? 'Edit' : 'Tambah'} {title}</h3><button type="button" onClick={() => setOpen(false)}><X className="w-5 h-5" /></button></div>
        <form onSubmit={submit} className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {fields.map((field) => <label key={field.key} className="block text-slate-700 font-semibold">
            <span className="block mb-1">{field.label}{field.required ? ' *' : ''}</span>
            {field.options ? <select required={field.required} value={String(draft[field.key] ?? '')} onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })} className="w-full border border-slate-300 rounded-lg p-2 bg-white">
              <option value="">Pilih {field.label}</option>{field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select> : field.type === 'textarea' ? <textarea required={field.required} value={String(draft[field.key] ?? '')} onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })} className="w-full border border-slate-300 rounded-lg p-2" /> : field.type === 'file' ? <>
              <input required={field.required && !draft[field.key]} type="file" accept={field.accept} onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => setDraft({ ...draft, [field.key]: String(reader.result || '') });
                reader.readAsDataURL(file);
              }} className="w-full border border-slate-300 rounded-lg p-2 bg-white" />
              {draft[field.key] && <span className="block mt-1 text-[10px] text-emerald-700">File sudah dipilih/terlampir.</span>}
            </> : <input required={field.required} type={field.type || 'text'} min={field.type === 'number' ? 0 : undefined} value={String(draft[field.key] ?? '')} onChange={(e) => setDraft({ ...draft, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value })} className="w-full border border-slate-300 rounded-lg p-2" />}
          </label>)}
          <div className="sm:col-span-2 flex justify-end gap-2 pt-2"><button type="button" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg border">Batal</button><button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">Simpan</button></div>
        </form>
      </div>
    </div>}
  </div>;
}
