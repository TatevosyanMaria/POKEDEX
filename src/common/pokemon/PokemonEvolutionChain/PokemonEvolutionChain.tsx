import React from 'react';
import type { EvolutionNode } from '../../../pages/PokedexPage/types';
import { Link } from 'react-router-dom';

import './PokemonEvolutionChain.scss';

const getIdFromUrl = (url?: string | null): number => {
  if (!url) return NaN;
  const parts = url.split('/').filter(Boolean);
  const last = parts[parts.length - 1];
  const n = Number(last);
  return Number.isFinite(n) ? n : NaN;
};

interface Props {
  chain?: EvolutionNode;
  className?: string;
  title?: string;
}

const ArrowRight: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="28"
    height="28"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <defs>
      <linearGradient id="evoArrow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    <path
      d="M3 12h15"
      stroke="url(#evoArrow)"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M14 7l5 5-5 5"
      stroke="url(#evoArrow)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const PokemonEvolutionChain: React.FC<Props> = ({
  chain,
  className,
  title = 'Evolution chain',
}) => {
  const evoList = React.useMemo(() => {
    const result: { name: string; id?: number }[] = [];
    const walk = (node?: EvolutionNode) => {
      if (!node) return;
      const name = node.species?.name as string | undefined;
      const id = getIdFromUrl(node.species?.url);
      if (name) result.push({ name, id: Number.isFinite(id) ? id : undefined });
      (node.evolves_to ?? []).forEach(walk);
    };
    walk(chain);
    return result;
  }, [chain]);

  if (!evoList.length || evoList.length < 2) return null;

  return (
    <section className={className}>
      <h2>{title}</h2>
      <ul className="evolution evolution--horizontal">
        {evoList.map((e, index) => {
          const icon = e.id
            ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${e.id}.png`
            : null;

          return (
            <React.Fragment key={`${e.name}-${e.id ?? 'x'}`}>
              <li className="evolution-item">
                {icon && (
                  <img
                    src={icon}
                    alt={e.name}
                    className="evolution-avatar"
                    width={64}
                    height={64}
                    loading="lazy"
                  />
                )}

                {e.id ? (
                  <Link to={`/pokemon/${e.id}`} className="evolution-name">
                    {e.name}
                  </Link>
                ) : (
                  <span className="evolution-name">{e.name}</span>
                )}
              </li>

              {index < evoList.length - 1 && (
                <li className="evolution-arrow" aria-hidden="true">
                  <ArrowRight className="evolution-arrow__svg" />
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ul>
    </section>
  );
};
