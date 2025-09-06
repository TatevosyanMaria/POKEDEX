import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../instance';
export interface RequestPokemonFormParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}
export const requestPokemonForm = ({
  params,
  config,
}: RequestPokemonFormParams) =>
  api.get(`/pokemon-form/${params.id}`, { ...config });
