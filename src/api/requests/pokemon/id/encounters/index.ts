import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../../instance';
export interface RequestPokemonEncountersParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}
export const requestPokemonEncounters = ({
  params,
  config,
}: RequestPokemonEncountersParams) =>
  api.get(`/pokemon/${params.id}/encounters`, { ...config });
