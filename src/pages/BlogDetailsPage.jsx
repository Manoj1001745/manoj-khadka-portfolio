import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Card, CardBody } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'
import { blogService } from '../services/blogService'
import { apiErrorMessage } from '../services/apiClient'
import { Markdown } from '../components/Markdown'
import { paths } from '../routes/paths'

export default function BlogDetailsPage() {
  const { slug } = useParams()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [post, setPost] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    blogService
      .getBySlug(slug)
      .then((res) => {
        if (!mounted) return
        setPost(res?.data || null)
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
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-[320px] w-full" />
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

  if (!post) {
    return (
      <div className="py-14 sm:py-16">
        <Container>
          <div className="glass rounded-2xl p-6 text-sm text-muted-fg">Post not found.</div>
        </Container>
      </div>
    )
  }

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <Button as={Link} to={paths.blog} variant="ghost" size="sm">
          <FiArrowLeft /> Back
        </Button>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{post.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {post.is_featured ? <Badge variant="success">Featured</Badge> : null}
          {post.category?.name ? <Badge variant="accent">{post.category.name}</Badge> : null}
          {post.reading_time ? <Badge>{post.reading_time} min read</Badge> : null}
          {post.published_at ? <Badge>{post.published_at}</Badge> : null}
        </div>

        <div className="mt-8">
          <Card>
            <CardBody>
              <Markdown content={post.content_markdown} />
            </CardBody>
          </Card>
        </div>
      </Container>
    </div>
  )
}
