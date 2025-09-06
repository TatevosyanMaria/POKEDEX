import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../instance';
import type { PokemonSpecies } from '../../../../pages/PokedexPage/types';

export interface RequestPokemonSpeciesParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}

export const requestPokemonSpecies = ({
  params,
  config,
}: RequestPokemonSpeciesParams) =>
  api.get<PokemonSpecies>(`pokemon-species/${params.id}`, { ...config });
