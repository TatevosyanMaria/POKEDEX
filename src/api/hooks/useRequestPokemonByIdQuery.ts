import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { requestPokemonById } from '../requests';
import type { PokemonDetails } from '../../pages/PokedexPage/types';

type Params = { id: number };

export function useRequestPokemonByIdQuery(
  { id }: Params,
  options?: UseQueryOptions<PokemonDetails, Error>
) {
  return useQuery<PokemonDetails, Error>({
    queryKey: ['pokemon', id],
    queryFn: async ({ signal }) => {
      const res = await requestPokemonById({
        params: { id },
        config: { signal },
      });
      return res.data;
    },
    ...options,
  });
}
