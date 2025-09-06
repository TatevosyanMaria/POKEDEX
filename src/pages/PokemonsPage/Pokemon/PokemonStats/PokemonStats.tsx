import React from 'react';
import type { PokemonStat } from '../../../../pages/PokedexPage/types';

type Props = {
  stats: PokemonStat[];
  className?: string;
  title?: string;
};

export const PokemonStats: React.FC<Props> = ({
  stats,
  className,
  title = 'Stats',
}) => {
  if (!stats?.length) return null;

  return (
    <section className={className}>
      <h2>{title}</h2>
      <ul>
        {stats.map((s) => (
          <li key={s.stat.name}>
            {s.stat.name.replace('-', ' ')}: {s.base_stat}
          </li>
        ))}
      </ul>
    </section>
  );
};
