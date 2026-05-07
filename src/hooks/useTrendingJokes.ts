import { useQuery } from '@tanstack/react-query'
import {
  trendingApi,
  type TrendingType,
} from '@/services/api/trending'

export function useTrendingJokes(
  type: TrendingType = 'all'
) {
  return useQuery({
    queryKey: ['trending-jokes', type],

    queryFn: () =>
      trendingApi.getTrendingJokes(type),

    staleTime: 1000 * 30,

    retry: 2,
  })
}