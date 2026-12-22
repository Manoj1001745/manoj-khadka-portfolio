import { apiClient } from './apiClient'

export const adminMessagesService = {
  async list({ page = 1, perPage = 20, search = '' } = {}) {
    const res = await apiClient.get('/api/admin/messages', {
      params: { page, per_page: perPage, search },
    })
    return res.data
  },
}
