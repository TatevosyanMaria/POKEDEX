import type { TeamItem } from './teamSlice';

function key(uid: string | null) {
  return uid ? `team_${uid}` : 'team_guest';
}

export function loadTeamFromLS(uid: string | null): TeamItem[] {
  try {
    const raw = localStorage.getItem(key(uid));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTeamToLS(uid: string | null, items: TeamItem[]) {
  try {
    localStorage.setItem(key(uid), JSON.stringify(items));
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to persist team', e);
  }
}
