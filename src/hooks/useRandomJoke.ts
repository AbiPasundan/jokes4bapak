import { useCallback, useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { jokesApi } from '@/services/api/jokes'
import type { Joke } from '@/types'
import { favoritesStore } from '@/store/favorites'

export function useRandomJoke() {
  const query = useQuery({
    queryKey: ['random-joke'],
    queryFn: async (): Promise<Joke> => {
      const data = await jokesApi.getRandomJoke()
      return {
        id: String(data.id),
        text: data.konten,
        category: data.kategori,
        createdAt: data.created_at,
      }
    },
    enabled: false,
    retry: 2,
    staleTime: 1000 * 30,
  })

  const { refetch } = query

  const fetchJoke = useCallback(() => {
    refetch()
  }, [refetch])

  return {
    joke: query.data ?? null,
    isLoading: query.isFetching,
    error: query.error,
    fetchJoke,
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Joke[]>(favoritesStore.getAll)

  useEffect(() => {
    const syncFavorites = () => {
      setFavorites(favoritesStore.getAll())
    }
    window.addEventListener('favorites-updated', syncFavorites)
    window.addEventListener('storage', syncFavorites)
    return () => {
      window.removeEventListener('favorites-updated', syncFavorites)
      window.removeEventListener('storage', syncFavorites)
    }
  }, [])

  const addFavorite = useCallback((joke: Joke) => {
    const updated = favoritesStore.add(joke)
    setFavorites(updated)
  }, [])

  const removeFavorite = useCallback((jokeId: string) => {
    const updated = favoritesStore.remove(jokeId)
    setFavorites(updated)
  }, [])

  const isFavorite = useCallback(
    (jokeId: string) => favorites.some((j) => j.id === jokeId),
    [favorites],
  )

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    count: favorites.length,
  }
}
