import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { readTeam, toggleMember } from './storage';

const qk = (uid: string | null) => ['team', uid ?? 'anon'] as const;

export function useTeamQuery(uid: string | null) {
  return useQuery({
    queryKey: qk(uid),
    queryFn: () => readTeam(uid),

    staleTime: Infinity,
    enabled: !!uid,
    initialData: () => (uid ? readTeam(uid) : []),
  });
}

export function useToggleTeamMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: { uid: string; pokemonId: number; add: boolean }) => {
      return toggleMember(p.uid, p.pokemonId, p.add);
    },
    onSuccess: (next, { uid }) => {
      qc.setQueryData(qk(uid), next);
    },
  });
}
