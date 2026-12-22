import bankingKhabarCover from '../assets/images/projects/banking-khabar.png'
import chakrapathCover from '../assets/images/projects/chakrapath.png'
import travelTourCover from '../assets/images/projects/travel-tour.png'
import risingHomeCover from '../assets/images/projects/rising-home.png'
import kitabYatraCover from '../assets/images/projects/kitab-yatra.png'

const projects = [
  {
    id: 1,
    slug: 'banking-khabar',
    title: 'Banking Khabar',
    excerpt: 'News-style frontend website with responsive layouts and modern UI.',
    description:
      'A responsive news-style frontend project inspired by Banking Khabar, focused on clean layout, readable typography, and mobile-first performance.',
    category: 'Frontend',
    is_featured: true,
    technologies: ['HTML', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
    live_url: 'https://bankingkhabar-ir19vsgsi-khadkamanoj1001-gmailcoms-projects.vercel.app/',
    github_url: '',
    cover_image_url: bankingKhabarCover,
    images: [{ url: bankingKhabarCover }],
    features: [],
    challenges: [],
  },
  {
    id: 2,
    slug: 'chakrapath',
    title: 'Chakrapath Clone',
    excerpt: 'Content-heavy site clone with responsive UI and reusable sections.',
    description:
      'A clone-style frontend project for Chakrapath with emphasis on responsive grids, reusable sections, and consistent spacing.',
    category: 'Frontend',
    is_featured: true,
    technologies: ['HTML', 'CSS3', 'JavaScript', 'React.js'],
    live_url: 'https://chakrapath-opal.vercel.app/',
    github_url: '',
    cover_image_url: chakrapathCover,
    images: [{ url: chakrapathCover }],
    features: [],
    challenges: [],
  },
  {
    id: 3,
    slug: 'solution',
    title: 'Solution',
    excerpt: 'Small frontend project deployed on Vercel.',
    description: 'A frontend project deployed on Vercel (demo link from previous portfolio).',
    category: 'Frontend',
    is_featured: false,
    technologies: ['HTML', 'CSS3', 'JavaScript'],
    live_url: 'https://solution-ochre.vercel.app/',
    github_url: '',
    cover_image_url: '',
    images: [],
    features: [],
    challenges: [],
  },
  {
    id: 4,
    slug: 'travel-tour',
    title: 'Travel & Tour',
    excerpt: 'Landing-page style travel site with responsive sections.',
    description:
      'A travel website UI with clean sections and responsive layout, deployed on Vercel.',
    category: 'Frontend',
    is_featured: false,
    technologies: ['HTML', 'CSS3', 'JavaScript', 'React.js'],
    live_url: 'https://travel-tour-ashen-ten.vercel.app/',
    github_url: '',
    cover_image_url: travelTourCover,
    images: [{ url: travelTourCover }],
    features: [],
    challenges: [],
  },
  {
    id: 5,
    slug: 'rising-home',
    title: 'Rising Home',
    excerpt: 'Real-estate style UI with cards and listing layouts.',
    description:
      'A frontend real-estate style website UI focusing on listing layouts and clean visual hierarchy.',
    category: 'Frontend',
    is_featured: false,
    technologies: ['HTML', 'CSS3', 'JavaScript', 'React.js'],
    live_url: 'https://rising-home.vercel.app/',
    github_url: '',
    cover_image_url: risingHomeCover,
    images: [{ url: risingHomeCover }],
    features: [],
    challenges: [],
  },
  {
    id: 6,
    slug: 'kitab-yatra',
    title: 'Kitab Yatra',
    excerpt: 'Book-focused UI with responsive layout and clean typography.',
    description:
      'A book-focused frontend UI with attention to typography and responsive composition.',
    category: 'Frontend',
    is_featured: false,
    technologies: ['HTML', 'CSS3', 'JavaScript', 'React.js'],
    live_url: 'https://kitab-yatra.vercel.app/',
    github_url: '',
    cover_image_url: kitabYatraCover,
    images: [{ url: kitabYatraCover }],
    features: [],
    challenges: [],
  },
]

export function getAllProjects() {
  return projects
}

export function getProjectCategories() {
  const set = new Set()
  for (const p of projects) if (p.category) set.add(p.category)
  return Array.from(set)
}

export function listProjects({ page = 1, perPage = 9, search = '', category = '' } = {}) {
  const q = (search || '').trim().toLowerCase()
  const cat = (category || '').trim().toLowerCase()

  let filtered = projects
  if (cat) filtered = filtered.filter((p) => (p.category || '').toLowerCase() === cat)
  if (q) {
    filtered = filtered.filter((p) => {
      const hay = `${p.title || ''} ${p.excerpt || ''} ${p.description || ''}`.toLowerCase()
      return hay.includes(q)
    })
  }

  const total = filtered.length
  const lastPage = Math.max(1, Math.ceil(total / perPage))
  const currentPage = Math.min(Math.max(1, page), lastPage)
  const start = (currentPage - 1) * perPage
  const paged = filtered.slice(start, start + perPage)

  return {
    data: paged,
    meta: {
      current_page: currentPage,
      last_page: lastPage,
      per_page: perPage,
      total,
    },
    filters: {
      categories: getProjectCategories(),
    },
  }
}

export function getProjectBySlug(slugOrId) {
  const key = String(slugOrId || '').trim()
  if (!key) return null

  const found = projects.find((p) => p.slug === key || String(p.id) === key)
  return found || null
}

export function relatedProjects(slugOrId, limit = 3) {
  const current = getProjectBySlug(slugOrId)
  if (!current) return []

  const sameCategory = projects.filter((p) => p.slug !== current.slug && p.category === current.category)
  if (sameCategory.length) return sameCategory.slice(0, limit)

  return projects.filter((p) => p.slug !== current.slug).slice(0, limit)
}
