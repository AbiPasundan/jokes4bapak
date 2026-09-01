// export const API_BASE_URL = 'https://candaan-api.vercel.app/api'
// export const API_BASE_URL = 'http://localhost:3002/api/v1'
export const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:3003/api'

export const ROUTES = {
  HOME: '/',
  TRENDING: '/trending',
  CATEGORIES: '/categories',
  FAVORITES: '/favorites',
  CATEGORY_DETAIL: '/categories/:categoryId',
} as const

export const STORAGE_KEYS = {
  FAVORITES: 'jokesbapak2_favorites',
  THEME_MODE: 'jokesbapak2_theme',
} as const
