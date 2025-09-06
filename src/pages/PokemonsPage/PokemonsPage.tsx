import React from 'react';
import { useRequestPokemonInfiniteQuery } from '../../api/hooks';
import { Pokemon } from './Pokemon/Pokemon';
import type { Paginated, Named } from '../PokedexPage/types';

import './PokemonsPage.scss';

type Page = Paginated<Named>;

const getIdFromUrl = (url?: string | null): number | undefined => {
  const last = url?.split('/').filter(Boolean).pop();
  const n = Number(last);
  return Number.isFinite(n) ? n : undefined;
};

export const PokemonsPage: React.FC = () => {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useRequestPokemonInfiniteQuery(24);

  const items = React.useMemo(() => {
    const pages = (data?.pages as Page[] | undefined) ?? [];
    const raw = pages.flatMap((p) =>
      (p.results ?? []).map((r) => ({
        id: getIdFromUrl(r.url),
        name: r.name,
      }))
    );

    const uniq = new Map<number, string>();
    for (const it of raw) {
      if (typeof it.id === 'number') uniq.set(it.id, it.name);
    }
    return Array.from(uniq, ([id, name]) => ({ id, name }));
  }, [data]);

  const sentinelRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    if (!hasNextPage || !sentinelRef.current) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) fetchNextPage();
    });
    io.observe(sentinelRef.current);
    return () => io.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (isLoading && !data) return <div style={{ padding: 16 }}>Loading…</div>;
  if (isError)
    return <div style={{ padding: 16, color: 'red' }}>Failed to load list</div>;

  return (
    <div className="pokemons-page">
      <div className="pokemons-grid">
        {items.map((it) => (
          <Pokemon key={it.id} id={it.id} />
        ))}
      </div>

      <div ref={sentinelRef} style={{ height: 1 }} />

      {hasNextPage && (
        <div className="actions">
          <button
            className="btn"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? 'Loading…' : 'Load more'}
          </button>
        </div>
      )}
    </div>
  );
};
