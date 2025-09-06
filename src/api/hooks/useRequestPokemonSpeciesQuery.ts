import { useQuery } from '@tanstack/react-query';
import { requestPokemonSpecies } from '../requests/pokemon-species/id';
import type { PokemonSpecies } from '../../pages/PokedexPage/types';

interface UseRequestPokemonSpeciesQueryParams {
  id: number;
}

export const useRequestPokemonSpeciesQuery = (
  { id }: UseRequestPokemonSpeciesQueryParams,
  options?: { enabled?: boolean }
) =>
  useQuery<PokemonSpecies, Error>({
    queryKey: ['pokemon-species', id],
    queryFn: async ({ signal }) => {
      const res = await requestPokemonSpecies({
        params: { id },
        config: { signal },
      });
      return res.data;
    },
    enabled: options?.enabled ?? true,
  });
