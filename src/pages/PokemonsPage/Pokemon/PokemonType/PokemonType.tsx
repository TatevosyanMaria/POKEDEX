import React from 'react';
import './PokemonType.scss';

interface PokemonTypeProps {
  type: { name: string };
}

export const PokemonType: React.FC<PokemonTypeProps> = ({ type }) => {
  const key = type.name.toLowerCase();
  const label = type.name.replace('-', ' ');

  return (
    <span className={`pokemon-type ${key}`} role="listitem">
      {label}
    </span>
  );
};
