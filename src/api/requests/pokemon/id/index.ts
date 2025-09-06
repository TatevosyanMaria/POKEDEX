import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../instance';
export interface RequestPokemonByIdParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}
export const requestPokemonById = ({
  params,
  config,
}: RequestPokemonByIdParams) => api.get(`/pokemon/${params.id}`, { ...config });
