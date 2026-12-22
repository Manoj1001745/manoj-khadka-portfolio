import { NavLink } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { Container } from './ui/Container'
import { paths } from '../routes/paths'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60 bg-bg/60">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-base font-semibold text-fg">Manoj Khadka</div>
            <p className="mt-2 text-sm text-muted-fg">
              Building premium, fast, and scalable web experiences with React, Next.js and Laravel.
            </p>
          </div>

          <div className="grid gap-2">
            <div className="text-sm font-semibold text-fg">Navigation</div>
            <NavLink className="text-sm text-muted-fg hover:text-fg" to={paths.home} end>
              Home
            </NavLink>
            <NavLink className="text-sm text-muted-fg hover:text-fg" to={paths.projects}>
              Projects
            </NavLink>
            <NavLink className="text-sm text-muted-fg hover:text-fg" to={paths.blog}>
              Blog
            </NavLink>
            <NavLink className="text-sm text-muted-fg hover:text-fg" to={paths.contact}>
              Contact
            </NavLink>
          </div>

          <div className="grid gap-3">
            <div className="text-sm font-semibold text-fg">Social</div>
            <div className="flex flex-wrap gap-2">
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2 text-sm text-fg hover:bg-muted/60"
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub />
                GitHub
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2 text-sm text-fg hover:bg-muted/60"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin />
                LinkedIn
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2 text-sm text-fg hover:bg-muted/60"
                href="mailto:hello@example.com"
              >
                <FiMail />
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-sm text-muted-fg sm:flex-row sm:items-center sm:justify-between">
          <div>© {year} Manoj Khadka. All rights reserved.</div>
          <div className="text-xs">Crafted with React • Tailwind • Laravel</div>
        </div>
      </Container>
    </footer>
  )
}
