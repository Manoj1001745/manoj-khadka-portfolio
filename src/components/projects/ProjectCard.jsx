import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { toProject } from '../../data/projects'
import { paths } from '../../routes/paths'
import { cn } from '../../utils/cn'
import { Badge } from '../ui/Badge'

const statusStyles = {
  Completed: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  'In Progress': 'bg-amber-500/15 text-amber-500 border-amber-500/30',
  Archived: 'bg-muted text-muted-fg border-border/70',
}

export function ProjectCard({ project, index = 0 }) {
  const item = toProject(project)
  const detailsHref = paths.projectDetails(item.slug || item.id)

  return (
    <article
      className={cn(
        'project-card group flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-card/55 shadow-premium backdrop-blur-md',
        'transition duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_22px_50px_hsl(var(--shadow)/0.22)]',
        'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        item.featured && 'ring-1 ring-primary/35',
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.title} screenshot`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            loading={index < 4 ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full items-end bg-gradient-to-br from-primary/30 via-accent/15 to-transparent p-4">
            <span className="text-sm font-medium text-fg/80">{item.title}</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-80" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {item.featured ? <Badge variant="success">Featured</Badge> : null}
          {item.category ? <Badge variant="accent">{item.category}</Badge> : null}
        </div>
        {item.status ? (
          <span
            className={cn(
              'absolute bottom-3 right-3 rounded-full border px-2.5 py-1 text-[11px] font-medium',
              statusStyles[item.status] || statusStyles.Archived,
            )}
          >
            {item.status}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-base font-semibold leading-snug text-fg">
          <Link
            to={detailsHref}
            className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70"
          >
            {item.title}
          </Link>
        </h3>
        {item.description ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-fg">{item.description}</p>
        ) : null}

        {item.technologies.length ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {item.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border/70 bg-muted/30 px-2 py-1 text-[11px] text-fg"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex items-center gap-2 pt-5">
          {item.githubUrl ? (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-muted/30 px-3 py-2 text-xs text-fg transition hover:border-primary/40 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70"
            >
              <FiGithub aria-hidden="true" />
              GitHub
            </a>
          ) : null}
          {item.liveUrl ? (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-accent px-3 py-2 text-xs text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70"
            >
              <FiExternalLink aria-hidden="true" />
              Live Demo
            </a>
          ) : null}
          <Link
            to={detailsHref}
            className="ml-auto text-xs font-medium text-fg underline decoration-border underline-offset-4 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  )
}
