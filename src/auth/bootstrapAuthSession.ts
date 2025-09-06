import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { QueryClient } from '@tanstack/react-query';
import { setUser } from '../store/authSlice';
import type { AppDispatch } from '../store';

export const bootstrapAuthSession = (
  dispatch: AppDispatch,
  qc: QueryClient
) => {
  return onAuthStateChanged(auth, (u: User | null) => {
    const dto = u
      ? {
          uid: u.uid,
          email: u.email,
          displayName: u.displayName,
          photoURL: u.photoURL,
        }
      : null;

    dispatch(setUser(dto));

    qc.setQueryData(['session'], dto ? { user: dto } : { user: null });
  });
};
