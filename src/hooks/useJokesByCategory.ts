import { useQuery } from '@tanstack/react-query'
import { jokesApi } from '@/services/api/jokes'
import type { Joke } from '@/types'

export function useJokesByCategory(categoryId?: string) {
  return useQuery({
    queryKey: ['jokes-by-category', categoryId],
    queryFn: async (): Promise<Joke[]> => {
      if (!categoryId) return []
      const data = await jokesApi.getJokesByCategory(categoryId)
      return data.map((item) => ({
        id: String(item.id),
        text: item.konten,
        category: item.kategori,
        createdAt: item.created_at,
      }))
    },
    enabled: Boolean(categoryId),
    staleTime: 1000 * 60 * 5,
  })
}
