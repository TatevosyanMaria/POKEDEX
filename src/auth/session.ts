import type { User as FbUser } from 'firebase/auth';

export type UserDTO = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
} | null;

export const toUserDTO = (u: FbUser | null): UserDTO =>
  u
    ? {
        uid: u.uid,
        email: u.email,
        displayName: u.displayName,
        photoURL: u.photoURL,
      }
    : null;
