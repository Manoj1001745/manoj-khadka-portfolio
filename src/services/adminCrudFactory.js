import { apiClient } from './apiClient'

export function makeAdminCrud(resource) {
  const base = `/api/admin/${resource}`

  return {
    async list({ page = 1, perPage = 10, search = '' } = {}) {
      const res = await apiClient.get(base, { params: { page, per_page: perPage, search } })
      return res.data
    },

    async create(payload) {
      const res = await apiClient.post(base, payload)
      return res.data
    },

    async update(id, payload) {
      const res = await apiClient.put(`${base}/${id}`, payload)
      return res.data
    },

    async remove(id) {
      const res = await apiClient.delete(`${base}/${id}`)
      return res.data
    },

    async get(id) {
      const res = await apiClient.get(`${base}/${id}`)
      return res.data
    },

    async upload(id, formData, { method = 'post', suffix = 'upload' } = {}) {
      const url = id ? `${base}/${id}/${suffix}` : `${base}/${suffix}`
      const res = await apiClient.request({
        url,
        method,
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return res.data
    },
  }
}
