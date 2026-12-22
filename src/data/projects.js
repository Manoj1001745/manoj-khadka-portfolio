import { getAllProjects } from './projectsData'

/**
 * Showcase shape used by the projects UI.
 * Source of truth remains `projectsData.js` — do not add projects here.
 *
 * @typedef {'Full Stack' | 'Frontend' | 'Backend' | 'Other'} ProjectCategory
 * @typedef {'Completed' | 'In Progress' | 'Archived'} ProjectStatus
 * @typedef {{
 *   id: string,
 *   slug: string,
 *   title: string,
 *   description: string,
 *   fullDescription?: string,
 *   image: string,
 *   gallery: string[],
 *   category: ProjectCategory | string,
 *   technologies: string[],
 *   githubUrl?: string,
 *   liveUrl?: string,
 *   featured?: boolean,
 *   status?: ProjectStatus,
 *   features?: string[],
 *   role?: string,
 *   challenges?: Array<string | { challenge?: string, solution?: string }>,
 * }} Project
 */

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'Full Stack', label: 'Full Stack' },
  { id: 'Frontend', label: 'Frontend' },
  { id: 'Backend', label: 'Backend' },
  { id: 'Other', label: 'Other' },
]

function asUrl(value) {
  const url = typeof value === 'string' ? value.trim() : ''
  return url || undefined
}

function asList(value) {
  return Array.isArray(value) ? value.filter(Boolean) : []
}

/** @param {Record<string, any>} project @returns {Project} */
export function toProject(project) {
  const gallery = asList(project.gallery).length
    ? asList(project.gallery).map((item) => (typeof item === 'string' ? item : item?.url)).filter(Boolean)
    : asList(project.images).map((item) => (typeof item === 'string' ? item : item?.url)).filter(Boolean)

  const image = asUrl(project.image) || asUrl(project.cover_image_url) || gallery[0] || ''

  return {
    id: String(project.id ?? project.slug ?? project.title),
    slug: String(project.slug ?? project.id ?? ''),
    title: project.title || 'Untitled project',
    description: project.excerpt || project.description || '',
    fullDescription: project.fullDescription || project.description || project.excerpt || '',
    image,
    gallery: gallery.length ? gallery : image ? [image] : [],
    category: project.category || 'Other',
    technologies: asList(project.technologies),
    githubUrl: asUrl(project.githubUrl) || asUrl(project.github_url),
    liveUrl: asUrl(project.liveUrl) || asUrl(project.live_url),
    featured: Boolean(project.featured ?? project.is_featured),
    status: project.status || undefined,
    features: asList(project.features),
    role: typeof project.role === 'string' && project.role.trim() ? project.role.trim() : undefined,
    challenges: asList(project.challenges),
  }
}

/** @returns {Project[]} */
export function getShowcaseProjects() {
  return getAllProjects().map(toProject)
}
