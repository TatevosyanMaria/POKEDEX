import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { upsertPublicUser } from '../../services/publicUsers';

function useDebouncedEffect(
  fn: () => void,
  deps: React.DependencyList,
  delay = 600
) {
  React.useEffect(() => {
    const id = setTimeout(fn, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export const SyncPublicUser: React.FC = () => {
  const user = useSelector((s: RootState) => s.auth.user);
  const team = useSelector((s: RootState) => s.team.items);

  useDebouncedEffect(() => {
    if (!user) return;

    void upsertPublicUser({
      uid: user.uid,
      displayName: user.displayName ?? null,
      email: user.email ?? null,
      photoURL: user.photoURL ?? null,
      team: team.map((t) => ({ id: t.id, name: t.name, image: t.image })),
      updatedAt: Date.now(),
    });
  }, [
    user?.uid,
    user?.displayName ?? null,
    user?.email ?? null,
    user?.photoURL ?? null,
    JSON.stringify(team),
  ]);

  return null;
};
