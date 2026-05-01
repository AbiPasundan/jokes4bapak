import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { jokesApi } from '@/services/api/jokes'
import type { Joke } from '@/types'
import { favoritesStore } from '@/store/favorites'

const generateId = (text: string): string =>
  `joke_${text.slice(0, 20).replace(/\s/g, '_')}_${Date.now()}`

export function useRandomJoke() {
  const [currentJoke, setCurrentJoke] = useState<Joke | null>(null)

  const query = useQuery({
    queryKey: ['random-joke'],
    queryFn: async () => {
      const text = await jokesApi.getRandomJoke()
      const joke: Joke = {
        id: generateId(text),
        text,
        createdAt: new Date().toISOString(),
      }
      setCurrentJoke(joke)
      return joke
    },
    enabled: false,
    retry: 2,
    staleTime: 1000 * 30,
  })

  const fetchJoke = useCallback(() => {
    query.refetch()
  }, [query])

  return {
    joke: currentJoke,
    isLoading: query.isFetching,
    error: query.error,
    fetchJoke,
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Joke[]>(favoritesStore.getAll)

  const addFavorite = useCallback((joke: Joke) => {
    const updated = favoritesStore.add(joke)
    setFavorites(updated)
  }, [])

  const removeFavorite = useCallback((jokeId: string) => {
    const updated = favoritesStore.remove(jokeId)
    setFavorites(updated)
  }, [])

  const isFavorite = useCallback(
    (jokeId: string) => favoritesStore.isFavorite(jokeId),
    [],
  )

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    count: favorites.length,
  }
}
