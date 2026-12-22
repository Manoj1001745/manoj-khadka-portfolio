import { apiClient } from './apiClient'

export const adminService = {
  async analytics() {
    const res = await apiClient.get('/api/admin/analytics')
    return res.data
  },
}
