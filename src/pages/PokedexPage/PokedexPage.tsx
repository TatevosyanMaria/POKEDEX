import React from 'react';
import './PokedexPage.scss';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';

import type {
  Paginated,
  Named,
  PokemonDetails,
  PokemonStat,
  PokemonAbility,
} from './types';
import { useRequestPokemonQuery } from '../../api/hooks';
import { requestPokemonById } from '../../api/requests';

const getIdFromUrl = (url: string) =>
  Number(url.split('/').filter(Boolean).pop());

function usePokemonList(limit = 50, offset = 0) {
  return useQuery<Paginated<Named>>({
    queryKey: ['pokemon-list', limit, offset],
    queryFn: async ({ signal }) => {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
        { signal }
      );
      if (!res.ok) throw new Error('Failed to load list');
      return res.json();
    },
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
}

const ChevronIcon: React.FC<{ dir?: 'left' | 'right' | 'up' | 'down' }> = ({
  dir = 'right',
}) => {
  const rotate =
    dir === 'left'
      ? 'rotate(180 12 12)'
      : dir === 'up'
      ? 'rotate(-90 12 12)'
      : dir === 'down'
      ? 'rotate(90 12 12)'
      : undefined;

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <g transform={rotate}>
        <path
          d="M8.5 5.5l7 6.5-7 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

export const PokedexPage: React.FC = () => {
  const qc = useQueryClient();

  const {
    data: listData,
    isLoading: listLoading,
    isError: listError,
  } = usePokemonList(50, 0);
  const list = listData?.results ?? [];

  const [selectedId, setSelectedId] = React.useState<number>(25);
  const [hoveredId, setHoveredId] = React.useState<number | null>(null);
  const activeId = hoveredId ?? selectedId;

  const { data, isLoading, isError, error } = useRequestPokemonQuery({
    id: activeId,
  });

  const artwork: string =
    data?.sprites?.other?.['official-artwork']?.front_default ??
    data?.sprites?.other?.dream_world?.front_default ??
    data?.sprites?.front_default ??
    '';

  const [imgReady, setImgReady] = React.useState(false);
  React.useEffect(() => {
    if (!artwork) return;
    setImgReady(false);
    const img = new Image();
    img.src = artwork;
    img.onload = () => setImgReady(true);
  }, [artwork]);

  const hoverTimer = React.useRef<number | null>(null);
  const handleEnter = (id: number) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      setHoveredId(id);
      qc.prefetchQuery<PokemonDetails>({
        queryKey: ['pokemon', id],
        queryFn: async () =>
          (await requestPokemonById({ params: { id } })).data,
        staleTime: 60_000,
      });
    }, 100);
  };

  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = React.useState<boolean>(
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 960px)').matches
      : false
  );
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(false);

  const updateMode = React.useCallback(() => {
    setIsMobile(window.matchMedia('(max-width: 960px)').matches);
  }, []);

  const updateScrollState = React.useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    if (isMobile) {
      const { scrollLeft, clientWidth, scrollWidth } = vp;
      setCanPrev(scrollLeft > 2);
      setCanNext(scrollLeft + clientWidth < scrollWidth - 2);
    } else {
      const { scrollTop, clientHeight, scrollHeight } = vp;
      setCanPrev(scrollTop > 2);
      setCanNext(scrollTop + clientHeight < scrollHeight - 2);
    }
  }, [isMobile]);

  React.useEffect(() => {
    updateMode();
    const onResize = () => {
      updateMode();
      setTimeout(updateScrollState, 0);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateMode, updateScrollState]);

  React.useEffect(() => {
    const t = setTimeout(updateScrollState, 0);
    return () => clearTimeout(t);
  }, [list.length, isMobile, updateScrollState]);

  const onViewportScroll = () => updateScrollState();

  const scrollByItems = (dir: 1 | -1) => {
    const vp = viewportRef.current;
    if (!vp) return;

    if (isMobile) {
      const first = vp.querySelector<HTMLElement>('.poke-list__item');
      const gap = 12;
      const step = (first?.offsetWidth || 240) + gap;
      vp.scrollBy({ left: dir * step, behavior: 'smooth' });
    } else {
      const first = vp.querySelector<HTMLElement>('.poke-list__item');
      const gap = 12;
      const step = (first?.offsetHeight || 96) + gap;

      vp.scrollBy({ top: dir * step * 6, behavior: 'smooth' });
    }
  };

  return (
    <div className="pokedex">
      <section className="pokedex__details">
        {(isLoading || listLoading) && (
          <div className="details-card skeleton" />
        )}
        {(isError || listError) && (
          <div style={{ color: 'red' }}>
            Error: {(error as Error | undefined)?.message ?? 'List failed'}
          </div>
        )}

        {data && (
          <article className="details-card">
            <header
              className="details-card__header"
              data-type={data.types?.[0]?.type?.name ?? 'normal'}
            >
              <div className="details-card__header-top">
                <h1 className="details-card__title">{data.name}</h1>
                <span className="details-card__id">
                  #{String(data.id).padStart(3, '0')}
                </span>
              </div>

              <div className="details-card__art">
                {artwork ? (
                  <img
                    className={`poke-art ${imgReady ? 'is-ready' : ''}`}
                    src={artwork}
                    alt={data.name}
                  />
                ) : (
                  <div className="img-skeleton" />
                )}
              </div>
            </header>

            <div className="details-card__body">
              <div className="stats-abilities">
                <div className="stats">
                  <h3>Stats</h3>
                  <ul className="kv">
                    {data?.stats?.map((s: PokemonStat) => (
                      <li key={s.stat.name}>
                        <span>{s.stat.name.replace('-', ' ')}</span>
                        <span className="value">{s.base_stat}</span>
                      </li>
                    ))}
                    <li>
                      <span>total</span>
                      <span className="value">
                        {data?.stats?.reduce(
                          (sum: number, s: PokemonStat) => sum + s.base_stat,
                          0
                        )}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="abilities">
                  <h3>Abilities</h3>
                  <ul className="list list--right">
                    {data?.abilities?.map((a: PokemonAbility) => (
                      <li key={a.ability.name}>
                        {a.ability.name.replace('-', ' ')}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        )}
      </section>

      <aside className="pokedex__sidebar">
        {listLoading && (
          <div style={{ color: '#fff', opacity: 0.7 }}>Loading…</div>
        )}
        {!listLoading && (
          <div className="poke-carousel">
            <button
              type="button"
              className={`carousel__btn carousel__btn--prev ${
                !canPrev ? 'is-disabled' : ''
              }`}
              aria-label="Previous"
              onClick={() => scrollByItems(-1)}
              disabled={!canPrev}
            >
              <ChevronIcon dir={isMobile ? 'left' : 'up'} />
            </button>

            <div
              className="poke-viewport"
              ref={viewportRef}
              onScroll={onViewportScroll}
            >
              <ul className="poke-list">
                {list.map((it) => {
                  const id = getIdFromUrl(it.url);
                  const active = id === activeId;
                  const icon = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

                  return (
                    <li key={it.name}>
                      <Link
                        to={`/pokemon/${id}`}
                        className={`poke-list__item ${
                          active ? 'is-active' : ''
                        }`}
                        onClick={() => setSelectedId(id)}
                        onMouseEnter={() => handleEnter(id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        <img
                          className="poke-list__avatar"
                          src={icon}
                          alt={it.name}
                        />
                        <span className="poke-list__name">{it.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <button
              type="button"
              className={`carousel__btn carousel__btn--next ${
                !canNext ? 'is-disabled' : ''
              }`}
              aria-label="Next"
              onClick={() => scrollByItems(1)}
              disabled={!canNext}
            >
              <ChevronIcon dir={isMobile ? 'right' : 'down'} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default PokedexPage;
