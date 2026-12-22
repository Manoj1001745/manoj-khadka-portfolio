import { apiClient } from './apiClient'

export const authService = {
  async login(email, password) {
    const res = await apiClient.post('/api/auth/login', { email, password })
    return res.data
  },

  async me() {
    const res = await apiClient.get('/api/auth/me')
    return res.data
  },

  async logout() {
    const res = await apiClient.post('/api/auth/logout')
    return res.data
  },
}
