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

export const CATEGORIES = [
  {
    id: 'receh',
    name: 'Receh',
    icon: '😂',
    description: 'Jokes receh yang bikin ngakak',
    jokeCount: 156,
    color: '#FFD93D',
  },
  {
    id: 'absurd',
    name: 'Absurd',
    icon: '🤪',
    description: 'Jokes yang bikin mikir "hah?"',
    jokeCount: 89,
    color: '#FF6B6B',
  },
  {
    id: 'sekolah',
    name: 'Sekolah',
    icon: '📚',
    description: 'Lucu-lucuan masa sekolah',
    jokeCount: 124,
    color: '#4ECDC4',
  },
  {
    id: 'keluarga',
    name: 'Keluarga',
    icon: '👨‍👩‍👧‍👦',
    description: 'Jokes hangat seputar keluarga',
    jokeCount: 98,
    color: '#A8E6CF',
  },
  {
    id: 'kerja',
    name: 'Kerja',
    icon: '💼',
    description: 'Humor dunia kerja dan kantor',
    jokeCount: 76,
    color: '#FF8B94',
  },
  {
    id: 'random',
    name: 'Random',
    icon: '🎲',
    description: 'Jokes random tanpa kategori',
    jokeCount: 200,
    color: '#C3A6FF',
  },
] as const

export const POPULARITY_BADGES = {
  hot: { label: 'Hot', color: '#FF4757', icon: '🔥' },
  trending: { label: 'Trending', color: '#FFA502', icon: '📈' },
  rising: { label: 'Rising', color: '#2ED573', icon: '🚀' },
  classic: { label: 'Classic', color: '#3B82F6', icon: '⭐' },
} as const
