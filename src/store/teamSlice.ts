import {
  createSlice,
  type PayloadAction,
  type ThunkAction,
} from '@reduxjs/toolkit';
import type { Action } from 'redux';
import type { RootState } from './index';
import toast from 'react-hot-toast';

export type TeamItem = {
  id: number;
  name: string;
  image: string;
};

export type TeamState = {
  items: TeamItem[];
};

const initialState: TeamState = { items: [] };

export const MAX_TEAM_SIZE = 6;

const slice = createSlice({
  name: 'team',
  initialState,
  reducers: {
    replaceTeam(state, action: PayloadAction<TeamItem[]>) {
      state.items = Array.isArray(action.payload)
        ? action.payload.slice(0, MAX_TEAM_SIZE)
        : [];
    },
    addToTeam(state, action: PayloadAction<TeamItem>) {
      const p = action.payload;
      if (state.items.some((i) => i.id === p.id)) return;
      if (state.items.length >= MAX_TEAM_SIZE) return;
      state.items.push(p);
    },
    removeFromTeam(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearTeam(state) {
      state.items = [];
    },
  },
});

export const { replaceTeam, addToTeam, removeFromTeam, clearTeam } =
  slice.actions;
export default slice.reducer;

export const selectTeam = (s: { team: TeamState }) => s.team.items;
export const selectIsInTeam = (id: number) => (s: { team: TeamState }) =>
  s.team.items.some((i) => i.id === id);
export const selectIsTeamFull = (s: { team: TeamState }) =>
  s.team.items.length >= MAX_TEAM_SIZE;

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

export const addToTeamWithToast =
  (pokemon: TeamItem): AppThunk =>
  (dispatch, getState) => {
    const items = getState().team.items;

    if (items.some((i) => i.id === pokemon.id)) {
      toast('This Pokémon is already in your team', { icon: '⚠️' });
      return;
    }

    if (items.length >= MAX_TEAM_SIZE) {
      toast('Your team is already full!', { icon: '⚠️' });
      return;
    }

    dispatch(addToTeam(pokemon));
    toast.success(`${pokemon.name} added to your team!`);
  };
