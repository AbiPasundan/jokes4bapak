import { useCallback, useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { jokesApi } from '@/services/api/jokes'
import type { Joke } from '@/types'
import { STORAGE_KEYS } from '@/constants'
import { FAVORITES_UPDATED_EVENT, favoritesStore } from '@/store/favorites'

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
    const handleFavoritesUpdated = (event: Event) => {
      const detail = (event as CustomEvent<Joke[]>).detail
      setFavorites(Array.isArray(detail) ? detail : favoritesStore.getAll())
    }
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.FAVORITES || event.key === null) {
        setFavorites(favoritesStore.getAll())
      }
    }
    window.addEventListener(FAVORITES_UPDATED_EVENT, handleFavoritesUpdated)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(FAVORITES_UPDATED_EVENT, handleFavoritesUpdated)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const addFavorite = useCallback((joke: Joke) => {
    favoritesStore.add(joke)
  }, [])

  const removeFavorite = useCallback((jokeId: string) => {
    favoritesStore.remove(jokeId)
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
