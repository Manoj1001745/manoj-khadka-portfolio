import { apiClient } from './apiClient'

export const adminResumeService = {
  async latest() {
    const res = await apiClient.get('/api/admin/resumes/latest')
    return res.data
  },

  async upload(file) {
    const formData = new FormData()
    formData.append('file', file)

    const res = await apiClient.post('/api/admin/resumes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },
}
