import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type UserDTO = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};

export type AuthState = {
  user: UserDTO | null;
  status: 'idle' | 'loading' | 'authenticated' | 'unauthenticated';
  error: string | null;
};

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
};

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading(state) {
      state.status = 'loading';
      state.error = null;
    },
    setUser(state, action: PayloadAction<UserDTO | null>) {
      state.user = action.payload;
      state.status = action.payload ? 'authenticated' : 'unauthenticated';
      state.error = null;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.status = state.user ? 'authenticated' : 'unauthenticated';
    },
    resetAuth(state) {
      state.user = null;
      state.status = 'unauthenticated';
      state.error = null;
    },
  },
});

export const { setLoading, setUser, setError, resetAuth } = slice.actions;
export default slice.reducer;
