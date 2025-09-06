import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { requestPokemonById } from '../requests';
import type { PokemonDetails } from '../../pages/PokedexPage/types';

interface Params {
  id: number;
}

export const useRequestPokemonQuery = ({ id }: Params) =>
  useQuery<PokemonDetails>({
    queryKey: ['pokemon', id],
    queryFn: async ({ signal }) => {
      const res = await requestPokemonById({
        params: { id },
        config: { signal },
      });
      return res.data;
    },
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    placeholderData: keepPreviousData,
    structuralSharing: true,
    refetchOnWindowFocus: false,
  });
