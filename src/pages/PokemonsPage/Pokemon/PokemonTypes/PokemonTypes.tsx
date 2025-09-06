import React from 'react';
import { PokemonType } from '../PokemonType/PokemonType';

interface PokemonTypesProps {
  types: { type: { name: string } }[];
}

export const PokemonTypes: React.FC<PokemonTypesProps> = ({ types }) => {
  if (!types?.length) return null;

  return (
    <div className="pokemon-types" role="list" aria-label="pokemon types">
      {types.map(({ type }) => (
        <PokemonType key={type.name} type={type} />
      ))}
    </div>
  );
};
