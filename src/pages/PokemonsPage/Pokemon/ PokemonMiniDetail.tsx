import React from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { addToTeamWithToast } from '../../../store/teamSlice';

import type {
  PokemonDetails,
  PokemonStat,
  PokemonAbility,
} from '../../PokedexPage/types';
import { PokemonTypes } from './PokemonTypes/PokemonTypes';

type Props = { data: PokemonDetails };

export const PokemonMiniDetail: React.FC<Props> = ({ data }) => {
  const isAuthed = useAppSelector((s) => !!s.auth.user);
  const team = useAppSelector((s) => s.team.items);
  const dispatch = useAppDispatch();

  const artwork =
    data.sprites?.other?.['official-artwork']?.front_default ??
    data.sprites?.front_default ??
    '';

  const stats = (data.stats ?? []).slice(0, 4) as PokemonStat[];
  const abilities = (data.abilities ?? []).slice(0, 3) as PokemonAbility[];

  const inTeam = team.some((p) => p.id === data.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToTeamWithToast({
        id: data.id,
        name: data.name,
        image: artwork,
      })
    );
  };

  return (
    <Link
      to={`/pokemon/${data.id}`}
      className="pokemon-card__overlay"
      aria-label={`Open ${data.name}`}
    >
      <div className="mini-detail">
        <div className="mini-detail__header">
          <h3 className="mini-detail__title">{data.name}</h3>
          <span className="mini-detail__id">
            #{String(data.id).padStart(3, '0')}
          </span>
        </div>

        {artwork && (
          <div className="mini-detail__art">
            <img
              src={artwork}
              alt={data.name}
              loading="lazy"
              decoding="async"
            />
          </div>
        )}

        <PokemonTypes types={data?.types ?? []} />

        <div className="mini-detail__body">
          <div className="mini-detail__col">
            <h4>Stats</h4>
            <ul className="mini-kv">
              {stats.map((s) => (
                <li key={s.stat.name}>
                  <span>{s.stat.name.replace('-', ' ')}</span>
                  <strong>{s.base_stat}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="mini-detail__col">
            <h4>Abilities</h4>
            <ul className="mini-list">
              {abilities.map((a) => (
                <li key={a.ability.name}>{a.ability.name.replace('-', ' ')}</li>
              ))}
            </ul>
          </div>
        </div>

        {isAuthed && (
          <div className="mini-detail__actions">
            <button
              className="btn-team btn-team--mini"
              onClick={handleClick}
              disabled={inTeam}
            >
              {inTeam ? 'Already in team' : 'Add to team'}
            </button>
          </div>
        )}

        <div className="mini-detail__hint">Click to open</div>
      </div>
    </Link>
  );
};
