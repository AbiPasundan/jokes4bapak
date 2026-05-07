import client from './client'
import type { ApiResponse } from '@/types/index'
import type { TrendingJoke } from '@/types/index'

export type TrendingType =
  | 'all'
  | 'daily'
  | 'weekly'
  | 'monthly'

export const trendingApi = {
  getTrendingJokes: async (
    type: TrendingType = 'all'
  ): Promise<TrendingJoke[]> => {
    const { data } = await client.get<
      ApiResponse<TrendingJoke[]>
    >(`/trending?type=${type}`)

    return data.data
  },
}

// import type { Category } from '@/types'
// import client from './client'

// export type TrendingType = | 'all' | 'daily' | 'weekly' | 'monthly'

// export const trendingApi = {
//     getTrendingJokes: async (
//         type: TrendingType = 'all'
//     ): Promise<Category[]> => {
//         const data = await client.get<Category[]>(
//             `/trending?type=${type}`
//         )

//         return data.data
//     },
// }