import axios from 'axios'
import { API_BASE_URL } from '@/constants'

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ??
      error.response?.data?.message ??
      error.message ??
      'Terjadi kesalahan. Coba lagi ya!'
    return Promise.reject({
      message,
      status: error.response?.status ?? 500,
    })
  },
)

export default client
