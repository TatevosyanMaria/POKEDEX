import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import teamReducer, { replaceTeam } from './teamSlice';

const KEY = (uid: string | null) => `team_v1::${uid ?? 'guest'}`;

export function loadTeamFromLS(uid: string | null) {
  try {
    const raw = localStorage.getItem(KEY(uid));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTeamToLS(uid: string | null, items: unknown) {
  try {
    localStorage.setItem(KEY(uid), JSON.stringify(items ?? []));
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to persist team', e);
  }
}

export const store = configureStore({
  reducer: { auth: authReducer, team: teamReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

store.dispatch(replaceTeam(loadTeamFromLS(null)));

let prevTeam = store.getState().team.items;
let prevUid = store.getState().auth.user?.uid ?? null;

store.subscribe(() => {
  const state = store.getState();
  const nextTeam = state.team.items;
  const nextUid = state.auth.user?.uid ?? null;

  if (nextUid !== prevUid) {
    prevUid = nextUid;
    const items = loadTeamFromLS(nextUid);
    store.dispatch(replaceTeam(items));
    prevTeam = items;
    return;
  }

  if (nextTeam !== prevTeam) {
    prevTeam = nextTeam;
    saveTeamToLS(nextUid, nextTeam);
  }
});
