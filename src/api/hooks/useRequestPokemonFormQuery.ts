import {
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
  type QueryKey,
} from '@tanstack/react-query';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import { api } from '../instance';

export type PokemonForm = Record<string, unknown>;

export const requestPokemonForm = ({
  params,
  config,
}: {
  params: { id: number };
  config?: AxiosRequestConfig;
}): Promise<AxiosResponse<PokemonForm>> =>
  api.get<PokemonForm>(`/pokemon-form/${params.id}`, { ...config });

type Params = { id: number };

type FormQueryOptions = Omit<
  UseQueryOptions<PokemonForm, Error, PokemonForm, QueryKey>,
  'queryKey' | 'queryFn'
>;

export const useRequestPokemonFormQuery = (
  params: Params,
  settings?: {
    options?: FormQueryOptions;
    config?: AxiosRequestConfig;
  }
): UseQueryResult<PokemonForm, Error> => {
  const opts: UseQueryOptions<PokemonForm, Error, PokemonForm, QueryKey> = {
    queryKey: ['pokemon-form', params.id] as const,
    queryFn: async ({ signal }) => {
      const res = await requestPokemonForm({
        params,
        config: { ...(settings?.config ?? {}), signal },
      });
      return res.data;
    },
    ...(settings?.options ?? {}),
  };

  return useQuery<PokemonForm, Error, PokemonForm, QueryKey>(opts);
};
