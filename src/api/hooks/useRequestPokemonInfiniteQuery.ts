import { useInfiniteQuery } from '@tanstack/react-query';
import type { Named, Paginated } from '../../pages/PokedexPage/types';

type Page = Paginated<Named>;
export function useRequestPokemonInfiniteQuery(limit = 24) {
  const FIRST_URL = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`;
  return useInfiniteQuery<Page, Error>({
    queryKey: ['pokemon-list-infinite', limit],
    initialPageParam: FIRST_URL,
    queryFn: async ({ pageParam, signal }) => {
      const res = await fetch(pageParam as string, { signal });
      if (!res.ok) throw new Error('Failed to load list');
      return res.json() as Promise<Page>;
    },
    getNextPageParam: (last) => last.next ?? undefined,
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    refetchOnWindowFocus: false,
  });
}
