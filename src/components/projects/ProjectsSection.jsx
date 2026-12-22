import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PROJECT_FILTERS, toProject } from '../../data/projects'
import { projectsService } from '../../services/projectsService'
import { Container } from '../ui/Container'
import { ProjectCard } from './ProjectCard'
import { ProjectFilters } from './ProjectFilters'

function countByFilter(projects) {
  const counts = { all: projects.length }
  for (const filter of PROJECT_FILTERS) {
    if (filter.id === 'all') continue
    counts[filter.id] = projects.filter(
      (project) => project.category.toLowerCase() === filter.id.toLowerCase(),
    ).length
  }
  return counts
}

export function ProjectsSection({ id = 'projects', showHeading = true, headingAs = 'h2' }) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState('all')
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    projectsService
      .list({ page: 1, perPage: 100 })
      .then((res) => {
        if (!mounted) return
        const rows = Array.isArray(res?.data) ? res.data : []
        setProjects(rows.map(toProject))
      })
      .catch(() => {
        if (!mounted) return
        setProjects([])
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  const counts = useMemo(() => countByFilter(projects), [projects])

  const visible = useMemo(() => {
    const filtered =
      active === 'all'
        ? projects
        : projects.filter((project) => project.category.toLowerCase() === active.toLowerCase())

    return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured))
  }, [active, projects])

  const featuredCount = projects.filter((project) => project.featured).length

  return (
    <section id={id} className="relative scroll-mt-24 overflow-hidden py-16 sm:py-20" aria-labelledby={`${id}-heading`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.16),transparent_60%)]"
      />
      <Container className="relative">
        {showHeading ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.35 }}
          >
            {headingAs === 'h1' ? (
              <h1 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                Things I&apos;ve <span className="text-gradient">Built.</span>
              </h1>
            ) : (
              <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                Things I&apos;ve <span className="text-gradient">Built.</span>
              </h2>
            )}
            <p className="mt-3 max-w-2xl text-sm text-muted-fg">
              A collection of projects, experiments, and solutions I&apos;ve developed using modern technologies.
            </p>
          </motion.div>
        ) : null}

        <div className={showHeading ? 'mt-8' : ''}>
          <ProjectFilters active={active} onChange={setActive} counts={counts} />
          <p className="mt-4 text-sm text-muted-fg" aria-live="polite">
            {loading
              ? 'Loading projects'
              : `${visible.length} ${visible.length === 1 ? 'project' : 'projects'}`}
            {!loading && featuredCount ? ` · ${featuredCount} featured` : ''}
          </p>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-80 animate-pulse rounded-xl border border-border/60 bg-muted/40" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-border/80 bg-card/40 px-6 py-14 text-center">
            <p className="text-sm text-muted-fg">
              {projects.length === 0
                ? 'No projects have been added yet.'
                : 'No projects in this category yet.'}
            </p>
          </div>
        ) : (
          <div
            id="project-grid"
            role="tabpanel"
            aria-labelledby={`project-filter-${active}`}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          >
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                className="h-full"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : Math.min(index, 8) * 0.05 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
