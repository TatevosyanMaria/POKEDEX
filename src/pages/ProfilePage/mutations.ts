import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProfile, type User as FbUser } from 'firebase/auth';
import { useAppDispatch } from '../../store/hooks';
import { setError, setLoading, setUser } from '../../store/authSlice';
import { auth } from '../../lib/firebase';
import { uploadToImgbb } from '../../services/imgbb';

const toDTO = (u: FbUser | null) =>
  u
    ? {
        uid: u.uid,
        email: u.email,
        displayName: u.displayName,
        photoURL: u.photoURL,
      }
    : null;

export const useUpdateAvatarMutation = () => {
  const qc = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation<string, Error, File>({
    mutationFn: async (file: File) => {
      dispatch(setLoading());

      const url = await uploadToImgbb(file);

      if (!auth.currentUser) throw new Error('No auth user');
      await updateProfile(auth.currentUser, { photoURL: url });

      return url;
    },

    onSuccess: () => {
      const dto = toDTO(auth.currentUser);
      dispatch(setUser(dto));
      qc.setQueryData(['session'], dto ? { user: dto } : { user: null });
    },

    onError: (e: unknown) => {
      const msg =
        (e as { message?: string })?.message ?? 'Failed to update avatar';
      dispatch(setError(msg));
    },
  });
};
