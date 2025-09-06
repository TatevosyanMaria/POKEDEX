import { useQuery } from '@tanstack/react-query';
import { requestStat } from '../requests';
interface Params {
  id: number;
}
export const useRequestStatQuery = ({ id }: Params) =>
  useQuery({
    queryKey: ['stat', id],
    queryFn: async ({ signal }) => {
      const res = await requestStat({ params: { id }, config: { signal } });
      return res.data;
    },
  });
