import { useQuery } from '@tanstack/react-query';
import { requestEvolutionChain } from '../requests/evolution-chain/id';
import type { EvolutionChain } from '../../pages/PokedexPage/types';

interface UseRequestEvolutionChainQueryParams {
  id: number;
}

export const useRequestEvolutionChainQuery = (
  { id }: UseRequestEvolutionChainQueryParams,
  options?: { enabled?: boolean }
) =>
  useQuery<EvolutionChain, Error>({
    queryKey: ['evolution-chain', id],
    queryFn: async ({ signal }) => {
      const res = await requestEvolutionChain({
        params: { id },
        config: { signal },
      });
      return res.data;
    },
    enabled: options?.enabled ?? true,
  });
