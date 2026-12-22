import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { toProject } from '../../data/projects'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

function challengeText(item) {
  if (typeof item === 'string') return { title: item, body: '' }
  return {
    title: item?.challenge || item?.title || '',
    body: item?.solution || item?.body || '',
  }
}

export function ProjectDetails({ project, titleAs = 'h2' }) {
  const item = toProject(project)
  const challenges = (item.challenges || []).map(challengeText).filter((c) => c.title || c.body)

  return (
    <div className="grid gap-6">
      <header className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {item.featured ? <Badge variant="success">Featured</Badge> : null}
          {item.category ? <Badge variant="accent">{item.category}</Badge> : null}
          {item.status ? <Badge>{item.status}</Badge> : null}
        </div>
        {titleAs === 'h1' ? (
          <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{item.title}</h1>
        ) : (
          <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{item.title}</h2>
        )}
        {item.fullDescription ? (
          <p className="max-w-3xl text-sm leading-relaxed text-muted-fg">{item.fullDescription}</p>
        ) : null}
      </header>

      {item.gallery.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {item.gallery.map((src, index) => (
            <img
              key={`${src}-${index}`}
              src={src}
              alt={`${item.title} screenshot ${index + 1}`}
              className="aspect-[16/10] w-full rounded-xl border border-border/70 object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      ) : null}

      {item.technologies.length ? (
        <div>
          <h3 className="text-sm font-semibold text-fg">Technologies</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {item.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border/70 bg-muted/30 px-2.5 py-1 text-xs text-fg"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {item.role ? (
        <div>
          <h3 className="text-sm font-semibold text-fg">Role</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-fg">{item.role}</p>
        </div>
      ) : null}

      {item.features.length ? (
        <div>
          <h3 className="text-sm font-semibold text-fg">Features</h3>
          <ul className="mt-2 grid gap-2 text-sm text-muted-fg">
            {item.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {challenges.length ? (
        <div>
          <h3 className="text-sm font-semibold text-fg">Challenges and solutions</h3>
          <ul className="mt-3 grid gap-3">
            {challenges.map((challenge) => (
              <li key={challenge.title || challenge.body} className="rounded-xl border border-border/70 bg-muted/20 p-4">
                {challenge.title ? <p className="text-sm font-medium text-fg">{challenge.title}</p> : null}
                {challenge.body ? <p className="mt-1 text-sm text-muted-fg">{challenge.body}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {item.githubUrl || item.liveUrl ? (
        <div className="flex flex-wrap gap-3">
          {item.githubUrl ? (
            <Button as="a" href={item.githubUrl} target="_blank" rel="noreferrer" variant="ghost">
              <FiGithub aria-hidden="true" /> GitHub
            </Button>
          ) : null}
          {item.liveUrl ? (
            <Button as="a" href={item.liveUrl} target="_blank" rel="noreferrer" variant="primary">
              <FiExternalLink aria-hidden="true" /> Live Demo
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
