import { categoriesJokesApi } from '@/services/api/categories'
import type { Category } from '@/types'
import { useQuery } from '@tanstack/react-query'

export function useCategoriesJokesApi() {
  const query = useQuery({
    queryKey: ['categories-list'],
    queryFn: async (): Promise<Category[]> => {
      const dataFromApi = await categoriesJokesApi.getCategoriesJokesApi()
      console.log(dataFromApi)
      return dataFromApi.map(item => ({
        name: item.name,
        id: item.id,
        color: item.color,
        description: item.description,
        icon: item.icon,
        total_jokes: item.total_jokes
      }))
    },
    staleTime: 1000 * 60 * 5,
  })

  return {
    categories: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
