const key = (uid: string) => `team:${uid}`;

export function readTeam(uid: string | null | undefined): number[] {
  if (!uid) return [];
  try {
    const raw = localStorage.getItem(key(uid));
    const arr = raw ? (JSON.parse(raw) as number[]) : [];
    return Array.isArray(arr) ? arr.filter(Number.isFinite) : [];
  } catch {
    return [];
  }
}

export function writeTeam(uid: string, ids: number[]) {
  localStorage.setItem(
    key(uid),
    JSON.stringify(ids.filter((n) => Number.isFinite(n) && n > 0))
  );
}

export function toggleMember(uid: string, pokemonId: number, add: boolean) {
  const cur = readTeam(uid);
  const next = add
    ? Array.from(new Set([...cur, pokemonId]))
    : cur.filter((id) => id !== pokemonId);
  writeTeam(uid, next);
  return next;
}
