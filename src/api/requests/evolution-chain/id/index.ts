import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../instance';
export interface RequestEvolutionChainParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}
export const requestEvolutionChain = ({
  params,
  config,
}: RequestEvolutionChainParams) =>
  api.get(`/evolution-chain/${params.id}`, { ...config });
