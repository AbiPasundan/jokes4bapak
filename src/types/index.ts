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

export interface ApiResponse<T> {
  data: T
}

export interface TrendingJoke {
  id: number
  konten: string
  score: number
  views: number
  shares: number
  category: string
  popularityBadge: 'hot' | 'trending' | 'rising' | 'classic'
  createdAt: string
}

export interface ApiResponseCategory {
  id: string
  name: string
  icon: string
  description: string
  color: string
  total_jokes: string
}

export interface Category {
  id: string
  name: string
  icon: string
  description: string
  color: string
  total_jokes: string
}

export interface JokeCategory {
  id: number;
  nama: string;
}

export interface ApiErrorResponse {
  message: string
  status: number
}

export interface RandomJokeResponse {
  konten: string
}
