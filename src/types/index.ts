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
  created_at: string
  score: number
}

export interface ApiResponseCategory {
  id: string
  name: string
  icon: string
  description: string
  color: string
  total_jokes: number
}

export interface Category {
  id: string
  name: string
  icon: string
  description: string
  color: string
  total_jokes: number
}

export interface JokeCategory {
  id: number;
  nama: string;
}

export interface ApiErrorResponse {
  error?: string
  message?: string
  status: number
}

export interface RandomJokeResponse {
  id: number
  konten: string
  kategori: string
  created_at: string
}
