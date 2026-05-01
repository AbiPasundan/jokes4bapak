import type { Category } from '@/types'
import client from './client'

export const categoriesJokesApi = {
  getCategoriesJokesApi: async (): Promise<Category[]> => {
    const { data } = await client.get<Category[]>('/categories')
    return data
  },
}
