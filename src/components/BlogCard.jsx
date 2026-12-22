import { Link } from 'react-router-dom'
import { Badge } from './ui/Badge'
import { Card } from './ui/Card'
import { paths } from '../routes/paths'

export function BlogCard({ post }) {
  return (
    <Card className="overflow-hidden">
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          {post?.is_featured ? <Badge variant="success">Featured</Badge> : null}
          {post?.category?.name ? <Badge variant="accent">{post.category.name}</Badge> : null}
          {post?.reading_time ? <Badge>{post.reading_time} min read</Badge> : null}
        </div>

        <div className="mt-3 text-lg font-semibold text-fg leading-snug">{post?.title}</div>
        <div className="mt-2 line-clamp-2 text-sm text-muted-fg">{post?.excerpt}</div>

        <div className="mt-4">
          <Link
            to={paths.blogDetails(post?.slug || post?.id)}
            className="text-sm font-medium text-fg underline decoration-border/60 underline-offset-4 hover:decoration-fg"
          >
            Read article
          </Link>
        </div>
      </div>
    </Card>
  )
}
