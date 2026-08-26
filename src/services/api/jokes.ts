import type { RandomJokeResponse } from '@/types'
import client from './client'

export const jokesApi = {
  getRandomJoke: async (): Promise<RandomJokeResponse> => {
    const { data } = await client.get<RandomJokeResponse>('/jokes/random')
    return data
  },

  getJokesByCategory: async (
    categoryId: string,
  ): Promise<RandomJokeResponse[]> => {
    const { data } = await client.get<RandomJokeResponse[]>(
      `/jokes/categories/${categoryId}`,
    )
    return data
  },
}
