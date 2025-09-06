import type { AxiosRequestConfig } from 'axios';
import { api } from '../../../instance';
export interface RequestStatParams {
  params: { id: number };
  config?: AxiosRequestConfig;
}
export const requestStat = ({ params, config }: RequestStatParams) =>
  api.get(`/stat/${params.id}`, { ...config });
