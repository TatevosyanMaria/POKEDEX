import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  type User as FbUser,
  type UserCredential,
} from 'firebase/auth';

import { auth, googleProvider } from '../lib/firebase';
import { useAppDispatch } from '../store/hooks';
import { setError, setLoading, setUser } from '../store/authSlice';
import type { RootState } from '../store';
import { loadTeamFromLS } from '../store';
import { replaceTeam } from '../store/teamSlice';

type MinimalAuthUser =
  | Pick<FbUser, 'uid' | 'email' | 'displayName' | 'photoURL'>
  | NonNullable<RootState['auth']['user']>
  | null;

const toDTO = (u: MinimalAuthUser) =>
  u
    ? {
        uid: u.uid,
        email: u.email ?? null,
        displayName: u.displayName ?? null,
        photoURL: u.photoURL ?? null,
      }
    : null;

type SignInVars = { email: string; password: string };

export const useSignInMutation = () => {
  const qc = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation<UserCredential, Error, SignInVars>({
    mutationFn: async ({ email, password }) => {
      dispatch(setLoading());
      return signInWithEmailAndPassword(auth, email, password);
    },
    onSuccess: (cred) => {
      const dto = toDTO(cred.user);
      dispatch(setUser(dto));

      const items = loadTeamFromLS(dto?.uid ?? null);
      dispatch(replaceTeam(items));

      qc.setQueryData(['session'], dto ? { user: dto } : { user: null });
    },
    onError: (e: unknown) => {
      const code = (e as { code?: string })?.code;
      const msg =
        code === 'auth/invalid-credential' || code === 'auth/wrong-password'
          ? 'Invalid email or password'
          : 'Sign in failed';
      dispatch(setError(msg));
    },
  });
};

type SignUpVars = {
  email: string;
  password: string;
  displayName?: string;
};

export const useSignUpMutation = () => {
  const qc = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation<UserCredential, Error, SignUpVars>({
    mutationFn: async ({ email, password, displayName }) => {
      dispatch(setLoading());
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) {
        await updateProfile(cred.user, { displayName });
      }
      return cred;
    },
    onSuccess: (cred) => {
      const dto = toDTO(cred.user);
      dispatch(setUser(dto));

      const items = loadTeamFromLS(dto?.uid ?? null);
      dispatch(replaceTeam(items));

      qc.setQueryData(['session'], dto ? { user: dto } : { user: null });
    },
    onError: (e: unknown) => {
      const code = (e as { code?: string })?.code;
      const msg =
        code === 'auth/email-already-in-use'
          ? 'Email already in use'
          : 'Sign up failed';
      dispatch(setError(msg));
    },
  });
};

export const useGoogleMutation = () => {
  const qc = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation<UserCredential, Error, void>({
    mutationFn: async () => {
      dispatch(setLoading());

      return signInWithPopup(auth, googleProvider);
    },
    onSuccess: (cred) => {
      const dto = toDTO(cred.user);
      dispatch(setUser(dto));

      const items = loadTeamFromLS(dto?.uid ?? null);
      dispatch(replaceTeam(items));

      qc.setQueryData(['session'], dto ? { user: dto } : { user: null });
    },
    onError: () => {
      dispatch(setError('Google auth failed'));
    },
  });
};
