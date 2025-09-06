import type { AxiosRequestConfig } from 'axios';
import { api } from '../../instance';
export interface RequestPokemonsParams {
  params: { limit: number; offset: number };
  config?: AxiosRequestConfig;
}
export const requestPokemons = ({ params, config }: RequestPokemonsParams) =>
  api.get(`/pokemon`, { params, ...config });
