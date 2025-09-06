import React from 'react';
import { useRequestPokemonQuery } from '../../../api/hooks';
import { SkeletonCard } from '../../../common/SkeletonCard/SkeletonCard';
import { PokemonMiniDetail } from './ PokemonMiniDetail';

import './PokemonCard.scss';

type Props = { id: number; className?: string };

export const Pokemon: React.FC<Props> = ({ id, className = '' }) => {
  const { data, isLoading, isError, error } = useRequestPokemonQuery({ id });

  if (isLoading) return <SkeletonCard />;

  if (isError) {
    const msg =
      (error as unknown as { message?: string })?.message ??
      'Failed to load Pokémon';
    return (
      <div
        className={`pokemon-card pokemon-card--error ${className}`}
        role="alert"
      >
        <span style={{ color: 'red' }}>Error: {msg}</span>
      </div>
    );
  }

  if (!data) return <SkeletonCard />;

  const imgSrc =
    data.sprites?.other?.['official-artwork']?.front_default ??
    data.sprites?.front_default ??
    '';

  return (
    <div className={`pokemon-card ${className}`}>
      {typeof data.id === 'number' && (
        <span className="pokemon-card__id">
          #{String(data.id).padStart(3, '0')}
        </span>
      )}

      {imgSrc ? (
        <img
          className="pokemon-card__img"
          src={imgSrc}
          alt={data.name}
          width={120}
          height={120}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="pokemon-card__img pokemon-card__img--placeholder"
          aria-hidden
        />
      )}

      <h2 className="pokemon-card__title">{data.name}</h2>

      <PokemonMiniDetail data={data} />
    </div>
  );
};

export default Pokemon;
