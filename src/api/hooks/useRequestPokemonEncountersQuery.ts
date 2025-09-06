import { useQuery } from '@tanstack/react-query';
import { requestPokemonEncounters } from '../requests';
import type { LocationAreaEncounter } from '../../pages/PokedexPage/types';

interface Params {
  id: number;
}
export const useRequestPokemonEncountersQuery = ({ id }: Params) =>
  useQuery<LocationAreaEncounter[]>({
    queryKey: ['pokemon-encounters', id],
    queryFn: async ({ signal }) => {
      const res = await requestPokemonEncounters({
        params: { id },
        config: { signal },
      });
      return res.data;
    },
  });
