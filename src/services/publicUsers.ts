import {
  collection,
  doc,
  getDocs,
  setDoc,
  serverTimestamp,
  Timestamp,
  type DocumentData,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export type PublicTeamItem = {
  id: number;
  name: string;
  image: string;
};

export type PublicUser = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  city?: string | null;
  team: PublicTeamItem[];

  updatedAt?: number;
};

function normalizeUserForWrite(input: Partial<PublicUser>): DocumentData {
  const out: DocumentData = {};

  if ('uid' in input) out.uid = input.uid ?? null;
  if ('displayName' in input) out.displayName = input.displayName ?? null;
  if ('email' in input) out.email = input.email ?? null;
  if ('photoURL' in input) out.photoURL = input.photoURL ?? null;
  if ('city' in input) out.city = input.city ?? null;

  if ('team' in input) {
    const team = Array.isArray(input.team) ? input.team : [];
    out.team = team.slice(0, 6);
  }

  out.updatedAt = serverTimestamp();

  return out;
}

function readUpdatedAt(v: unknown): number | undefined {
  if (typeof v === 'number') return v;
  if (v instanceof Timestamp) return v.toMillis();
  return undefined;
}

export async function upsertPublicUser(input: PublicUser): Promise<void> {
  const ref = doc(db, 'publicUsers', input.uid);
  const payload = normalizeUserForWrite(input);
  await setDoc(ref, payload, { merge: true });
}

export async function patchPublicUser(
  uid: string,
  patch: Partial<PublicUser>
): Promise<void> {
  const ref = doc(db, 'publicUsers', uid);
  const payload = normalizeUserForWrite(patch);
  await setDoc(ref, payload, { merge: true });
}

export async function fetchPublicUsers(): Promise<PublicUser[]> {
  const snap = await getDocs(collection(db, 'publicUsers'));
  return snap.docs.map((d) => {
    const data = d.data() as DocumentData;

    const teamRaw = Array.isArray(data.team)
      ? (data.team as PublicTeamItem[])
      : [];

    return {
      uid: String(data.uid ?? d.id),
      displayName: (data.displayName ?? null) as string | null,
      email: (data.email ?? null) as string | null,
      photoURL: (data.photoURL ?? null) as string | null,
      city: ('city' in data ? data.city ?? null : null) as string | null,
      team: teamRaw,
      updatedAt: readUpdatedAt(data.updatedAt),
    };
  });
}
