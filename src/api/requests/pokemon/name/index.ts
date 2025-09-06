import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../instance';
export interface RequestPokemonByNameParams {
  params: { name: string };
  config?: AxiosRequestConfig;
}
export const requestPokemonByName = ({
  params,
  config,
}: RequestPokemonByNameParams) =>
  api.get(`/pokemon/${params.name}`, { ...config });
