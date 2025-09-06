import { useQuery } from '@tanstack/react-query';
import { fetchPublicUsers, type PublicUser } from '../../services/publicUsers';

export function usePublicUsersQuery() {
  return useQuery<PublicUser[], Error>({
    queryKey: ['public-users'],
    queryFn: fetchPublicUsers,
    staleTime: 60_000,
  });
}
