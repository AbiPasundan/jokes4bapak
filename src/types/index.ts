export interface Joke {
  id: string
  text: string
  category?: string
  createdAt?: string
}

export interface JokeReaction {
  type: 'laugh' | 'meh' | 'love' | 'fire'
  count: number
}

export interface TrendingJoke {
  id: string
  text: string
  score: number
  views: number
  shares: number
  category: string
  popularityBadge: 'hot' | 'trending' | 'rising' | 'classic'
  createdAt: string
}

export interface Category {
  id: string
  name: string
  icon: string
  description: string
  jokeCount: number
  color: string
}

export type JokeCategory = 'receh' | 'absurd' | 'sekolah' | 'keluarga' | 'kerja' | 'random'

export interface ApiErrorResponse {
  message: string
  status: number
}

export interface RandomJokeResponse {
  konten: string
}
