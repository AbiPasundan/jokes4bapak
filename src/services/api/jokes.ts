import type { RandomJokeResponse } from '@/types'
import client from './client'

export const jokesApi = {
  getRandomJoke: async (): Promise<string> => {
    const { data } = await client.get<RandomJokeResponse>('/jokes/random')
    return data.konten
  },
}
