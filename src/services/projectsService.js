import { apiClient } from './apiClient'
import { env } from './env'
import { getProjectBySlug, listProjects, relatedProjects } from '../data/projectsData'

function shouldUseLocalProjects() {
  return Boolean(env.useLocalData)
}

export const projectsService = {
  async list({ page = 1, perPage = 9, search = '', category = '' } = {}) {
    if (shouldUseLocalProjects()) {
      return listProjects({ page, perPage, search, category })
    }

    try {
      const res = await apiClient.get('/api/projects', {
        params: { page, per_page: perPage, search, category },
      })
      return res.data
    } catch {
      return listProjects({ page, perPage, search, category })
    }
  },

  async getBySlug(slug) {
    if (shouldUseLocalProjects()) {
      const project = getProjectBySlug(slug)
      return { data: project }
    }

    try {
      const res = await apiClient.get(`/api/projects/${encodeURIComponent(slug)}`)
      return res.data
    } catch {
      const project = getProjectBySlug(slug)
      return { data: project }
    }
  },

  async related(slug) {
    if (shouldUseLocalProjects()) {
      return { data: relatedProjects(slug) }
    }

    try {
      const res = await apiClient.get(`/api/projects/${encodeURIComponent(slug)}/related`)
      return res.data
    } catch {
      return { data: relatedProjects(slug) }
    }
  },
}
