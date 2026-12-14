import { useEffect, useRef, useState } from 'react';
import { api, ApiError } from '../services/api';
import { mergeSnapshots, Snapshot } from '../utils/snapshotMerge';

export type SyncStatus = 'loading' | 'synced' | 'saving' | 'offline' | 'readonly' | 'conflict' | 'invalid';
type Draft = { base: Snapshot; payload: Snapshot };

export function useSnapshotSync(user: { id: number; role: string } | null, payload: Snapshot, apply: (payload: Snapshot) => void) {
  const [status, setStatus] = useState<SyncStatus>('loading');
  const [message, setMessage] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const latest = useRef(payload);
  const applyRef = useRef(apply);
  latest.current = payload;
  applyRef.current = apply;
  const run = useRef<(choice?: 'local' | 'server', manual?: boolean) => Promise<void>>(async () => {});
  const persist = useRef<() => void>(() => {});
  const dirty = useRef(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    let busy = false;
    let ready = false;
    let version = 0;
    // Missing modules in the server response mean empty/default module state.
    // Keep a stable baseline so applying a partial response does not turn the
    // untouched defaults into local edits and immediately write them back.
    const defaults = latest.current;
    let base = latest.current;
    let blocked: 'conflict' | 'invalid' | null = null;
    let rejectedJson = '';
    const key = `simap_pending_snapshot_${user.id}`;
    const readDraft = (): Draft | null => {
      try {
        const draft = JSON.parse(sessionStorage.getItem(key) || 'null');
        return draft?.base && draft?.payload ? draft : null;
      } catch { return null; }
    };
    const saveDraft = () => {
      if (!active || user.role !== 'admin') return;
      dirty.current = JSON.stringify(latest.current) !== JSON.stringify(base);
      try {
        if (dirty.current) sessionStorage.setItem(key, JSON.stringify({ base, payload: latest.current }));
        else if (ready) sessionStorage.removeItem(key);
      } catch {
        setMessage('Draft belum dapat disimpan di browser. Unduh draft sebelum menutup halaman.');
      }
    };
    persist.current = saveDraft;
    const install = (value: Snapshot) => {
      latest.current = value;
      applyRef.current(value);
    };
    const reconcile = async (choice?: 'local' | 'server', poll = false) => {
      const response = await api.getAppData<Snapshot>();
      if (!active) return false;
      const remote = response.data;
      if (poll && remote?.version === version) return true;
      const draft = !ready ? readDraft() : null;
      const local = draft?.payload ?? latest.current;
      const ancestor = draft?.base ?? base;
      const remotePayload = {
        ...defaults,
        ...Object.fromEntries(Object.entries(remote?.payload ?? {}).filter(([module]) => module in defaults)),
      };
      version = remote?.version ?? 0;
      setLastSyncedAt(remote?.updated_at ?? null);
      if (user.role !== 'admin' || choice === 'server') {
        base = remotePayload;
        install(remotePayload);
        blocked = null;
      } else {
        // With no server snapshot, retain the empty defaults and any user draft.
        const merged = !remote ? { payload: local, conflicts: [] } : mergeSnapshots(ancestor, local, remotePayload, choice === 'local');
        if (merged.conflicts.length && choice !== 'local') {
          blocked = 'conflict';
          // Retain both the original base and draft until the user chooses.
          base = ancestor;
          install(local);
          setStatus('conflict');
          setMessage(`Perubahan bersamaan pada: ${merged.conflicts.join(', ')}. Unduh draft atau pilih versi yang ingin dipakai.`);
          ready = true;
          saveDraft();
          return false;
        }
        base = remotePayload;
        install(merged.payload);
        blocked = null;
      }
      ready = true;
      saveDraft();
      return true;
    };
    const sync = async (choice?: 'local' | 'server', manual = false) => {
      if (!active || busy) return;
      if (blocked === 'conflict' && !choice) return;
      if (blocked === 'invalid' && rejectedJson === JSON.stringify(latest.current) && !choice && !manual) return;
      busy = true;
      let attemptedJson = '';
      try {
        if (!ready || choice || !dirty.current) {
          if (!ready || choice) setStatus('loading');
          if (!await reconcile(choice, ready && !choice)) return;
        }
        if (!active) return;
        if (user.role !== 'admin') { setStatus('readonly'); return; }
        saveDraft();
        if (!dirty.current) { setStatus('synced'); setMessage(''); return; }
        const sent = latest.current;
        attemptedJson = JSON.stringify(sent);
        setStatus('saving');
        try {
          const response = await api.saveAppData(sent, version);
          if (!active) return;
          version = response.data.version;
          base = sent;
          blocked = null;
          setLastSyncedAt(response.data.updated_at);
          saveDraft();
          setStatus(dirty.current ? 'saving' : 'synced');
          setMessage('');
        } catch (error) {
          if (!active) return;
          if (error instanceof ApiError && error.status === 409) {
            if (await reconcile()) setStatus('saving');
          } else throw error;
        }
      } catch (error) {
        if (!active) return;
        saveDraft();
        if (error instanceof ApiError && error.status === 422) {
          blocked = 'invalid';
          rejectedJson = attemptedJson;
          setStatus('invalid');
          setMessage(Object.entries(error.errors ?? {}).map(([field, errors]) => `${field}: ${errors.join(' ')}`).join(' ') || error.message);
        } else {
          setStatus('offline');
          setMessage(error instanceof Error ? error.message : 'Koneksi gagal. Draft dipertahankan; penyimpanan akan dicoba kembali.');
        }
      } finally { busy = false; }
    };
    run.current = sync;
    const restored = user.role === 'admin' ? readDraft() : null;
    if (restored) {
      base = restored.base;
      install(restored.payload);
    }
    void sync();
    const retry = () => { void sync(); };
    const timer = window.setInterval(retry, 10000);
    window.addEventListener('online', retry);
    const beforeUnload = (event: BeforeUnloadEvent) => {
      saveDraft();
      if (dirty.current) { event.preventDefault(); event.returnValue = ''; }
    };
    window.addEventListener('beforeunload', beforeUnload);
    return () => {
      saveDraft();
      active = false;
      run.current = async () => {};
      persist.current = () => {};
      window.clearInterval(timer);
      window.removeEventListener('online', retry);
      window.removeEventListener('beforeunload', beforeUnload);
    };
  }, [user?.id, user?.role]);

  useEffect(() => {
    persist.current();
    const timer = window.setTimeout(() => { void run.current(); }, 900);
    return () => window.clearTimeout(timer);
  }, [payload]);

  return { databaseSyncStatus: status, databaseSyncMessage: message, databaseLastSyncedAt: lastSyncedAt,
    retryDatabaseSync: () => { void run.current(undefined, true); },
    resolveDatabaseConflict: (choice: 'local' | 'server') => { void run.current(choice); },
  };
}
