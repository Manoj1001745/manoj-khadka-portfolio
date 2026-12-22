import { apiClient } from './apiClient'

export const blogService = {
  async list({ page = 1, perPage = 6, search = '', category = '' } = {}) {
    const res = await apiClient.get('/api/blogs', {
      params: { page, per_page: perPage, search, category },
    })
    return res.data
  },

  async getBySlug(slug) {
    const res = await apiClient.get(`/api/blogs/${encodeURIComponent(slug)}`)
    return res.data
  },

  async categories() {
    const res = await apiClient.get('/api/categories')
    return res.data
  },
}
