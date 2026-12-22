import { apiClient } from './apiClient'

export const messageService = {
  async sendMessage(payload) {
    const res = await apiClient.post('/api/messages', payload)
    return res.data
  },
}
