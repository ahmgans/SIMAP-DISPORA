export type Snapshot = Record<string, unknown>;
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Three-way merge: retain independent module edits, ask about concurrent edits. */
export function mergeSnapshots(base: Snapshot, local: Snapshot, remote: Snapshot, preferLocal = false) {
  const payload: Snapshot = { ...remote };
  const conflicts: string[] = [];
  for (const key of Object.keys(local)) {
    if (same(local[key], base[key])) continue;
    if (!same(remote[key], base[key]) && !same(remote[key], local[key])) {
      conflicts.push(key);
      if (!preferLocal) continue;
    }
    payload[key] = local[key];
  }
  return { payload, conflicts };
}
