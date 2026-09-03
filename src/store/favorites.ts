import type { Joke } from '@/types'
import { STORAGE_KEYS } from '@/constants'

const getFavorites = (): Joke[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.FAVORITES)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export const FAVORITES_UPDATED_EVENT = 'favorites-updated'

const saveFavorites = (jokes: Joke[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(jokes))
  } catch {
    console.warn('Failed to save favorites to localStorage')
  }
  window.dispatchEvent(new CustomEvent(FAVORITES_UPDATED_EVENT, { detail: jokes }))
}

export const favoritesStore = {
  getAll: getFavorites,

  add: (joke: Joke): Joke[] => {
    const favorites = getFavorites()
    const exists = favorites.some((j) => j.id === joke.id)
    if (exists) return favorites
    const updated = [joke, ...favorites]
    saveFavorites(updated)
    return updated
  },

  remove: (jokeId: string): Joke[] => {
    const favorites = getFavorites()
    const updated = favorites.filter((j) => j.id !== jokeId)
    saveFavorites(updated)
    return updated
  },

  isFavorite: (jokeId: string): boolean => {
    const favorites = getFavorites()
    return favorites.some((j) => j.id === jokeId)
  },

  clear: (): void => {
    saveFavorites([])
  },
}
