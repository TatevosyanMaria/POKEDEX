import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { addToTeamWithToast } from '../../store/teamSlice';
import type { PokemonAbility } from '../PokedexPage/types';
import { PokemonTypes } from '../PokemonsPage/Pokemon/PokemonTypes/PokemonTypes';
import { PokemonStats } from '../PokemonsPage/Pokemon/PokemonStats/PokemonStats';
import { PokemonEvolutionChain } from '../../common/pokemon/PokemonEvolutionChain/PokemonEvolutionChain';
import {
  useRequestPokemonQuery,
  useRequestPokemonSpeciesQuery,
  useRequestEvolutionChainQuery,
} from '../../api/hooks';

import './PokemonPage.scss';

const getIdFromUrl = (url?: string | null) =>
  Number(url?.split('/').filter(Boolean).pop());

export const PokemonPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);

  const dispatch = useDispatch<AppDispatch>();
  const isAuthed = useSelector((s: RootState) => !!s.auth.user);
  const team = useSelector((s: RootState) => s.team.items);

  const { data } = useRequestPokemonQuery({ id: numericId });
  const species = useRequestPokemonSpeciesQuery(
    { id: numericId },
    { enabled: !!numericId }
  );
  const evoChainId = React.useMemo(
    () => getIdFromUrl(species.data?.evolution_chain?.url),
    [species.data?.evolution_chain?.url]
  );
  const chain = useRequestEvolutionChainQuery(
    { id: evoChainId as number },
    { enabled: !!evoChainId }
  );

  if (!data) return <div>Loading…</div>;

  const artwork: string =
    data.sprites?.other?.['official-artwork']?.front_default ??
    data.sprites?.front_default ??
    '';

  const inTeam = team.some((p) => p.id === data.id);

  const handleClick = () => {
    dispatch(
      addToTeamWithToast({
        id: data.id,
        name: data.name,
        image: artwork,
      })
    );
  };

  return (
    <div className="pokemon-page">
      <h1 className="pokemon-page__title">
        <span>{data.name}</span>
        <span>#{String(data.id).padStart(3, '0')}</span>
      </h1>

      {isAuthed && (
        <div className="pokemon-page__actions">
          <button className="btn-team" onClick={handleClick}>
            {inTeam ? 'Already in team' : 'Add to team'}
          </button>
        </div>
      )}

      {artwork && (
        <img className="pokemon-image" src={artwork} alt={data.name} />
      )}
      <PokemonTypes types={data.types ?? []} />
      <PokemonStats stats={data.stats ?? []} />

      {species.data && (
        <section className="species">
          <h2>Description</h2>
          <p>
            {
              species.data.flavor_text_entries.find(
                (f: { language: { name: string } }) => f.language.name === 'en'
              )?.flavor_text
            }
          </p>
        </section>
      )}

      {chain.data && <PokemonEvolutionChain chain={chain.data.chain} />}

      <h2>Abilities</h2>
      <ul>
        {data.abilities?.map((a: PokemonAbility) => (
          <li key={a.ability.name}>{a.ability.name.replace('-', ' ')}</li>
        ))}
      </ul>
    </div>
  );
};
