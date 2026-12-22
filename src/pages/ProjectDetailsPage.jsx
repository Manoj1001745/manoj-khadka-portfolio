import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Skeleton } from '../components/ui/Skeleton'
import { projectsService } from '../services/projectsService'
import { apiErrorMessage } from '../services/apiClient'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectDetails } from '../components/projects/ProjectDetails'
import { paths } from '../routes/paths'

export default function ProjectDetailsPage() {
  const { slug } = useParams()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [project, setProject] = useState(null)
  const [related, setRelated] = useState([])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    Promise.all([projectsService.getBySlug(slug), projectsService.related(slug)])
      .then(([p, r]) => {
        if (!mounted) return
        setProject(p?.data || null)
        setRelated(r?.data || [])
      })
      .catch((err) => {
        if (!mounted) return
        setError(err)
      })
      .finally(() => {
        if (!mounted) return
        setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [slug])

  if (loading) {
    return (
      <div className="py-14 sm:py-16">
        <Container className="grid gap-6">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-[360px] w-full" />
          <div className="grid gap-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </Container>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-14 sm:py-16">
        <Container>
          <div className="glass rounded-2xl p-6 text-sm text-rose-300">{apiErrorMessage(error)}</div>
        </Container>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="py-14 sm:py-16">
        <Container>
          <div className="glass rounded-2xl p-6 text-sm text-muted-fg">Project not found.</div>
        </Container>
      </div>
    )
  }

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <Button as={Link} to={paths.projects} variant="ghost" size="sm">
          <FiArrowLeft /> Back
        </Button>

        <div className="mt-6">
          <ProjectDetails project={project} titleAs="h1" />
        </div>

        {related?.length ? (
          <div className="mt-12">
            <h2 className="text-lg font-semibold text-fg">Related projects</h2>
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {related.slice(0, 3).map((p, index) => (
                <ProjectCard key={p.id} project={p} index={index} />
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  )
}
