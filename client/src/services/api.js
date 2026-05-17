import axios from 'axios'

// Через Vite proxy — той самий origin, без CORS
export const api = axios.create({
  baseURL: '/api',
})
