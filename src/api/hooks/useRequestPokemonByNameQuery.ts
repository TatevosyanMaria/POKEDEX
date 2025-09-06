import { useQuery } from '@tanstack/react-query';
import { requestPokemonByName } from '../requests';
import type { PokemonDetails } from '../../pages/PokedexPage/types';

interface Params {
  name: string;
}
export const useRequestPokemonByNameQuery = ({ name }: Params) =>
  useQuery<PokemonDetails>({
    queryKey: ['pokemon', name],
    queryFn: async ({ signal }) => {
      const res = await requestPokemonByName({
        params: { name },
        config: { signal },
      });
      return res.data;
    },
  });
