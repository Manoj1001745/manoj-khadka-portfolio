import { useEffect, useMemo, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { Container } from './ui/Container'
import { Button } from './ui/Button'
import { ThemeToggle } from './ThemeToggle'
import { cn } from '../utils/cn'
import { paths } from '../routes/paths'

function linkClass({ isActive }) {
  return cn(
    'rounded-xl px-3 py-2 text-sm transition',
    isActive
      ? 'bg-muted/60 text-fg border border-border/60'
      : 'text-muted-fg hover:text-fg hover:bg-muted/40',
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const items = useMemo(
    () => [
      { to: paths.home, label: 'Home' },
      { to: paths.projects, label: 'Projects' },
      { to: paths.blog, label: 'Blog' },
      { to: paths.contact, label: 'Contact' },
    ],
    [],
  )

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-bg/40 backdrop-blur supports-[backdrop-filter]:bg-bg/15 border-b border-border/60">
        <Container className="flex h-16 items-center justify-between">
          <NavLink to={paths.home} className="group inline-flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/80 to-accent/80 text-white shadow-premium">
              M
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-fg group-hover:opacity-90">Manoj Khadka</div>
              <div className="text-xs text-muted-fg">Frontend / Full Stack</div>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <NavLink key={it.to} to={it.to} className={linkClass} end={it.to === paths.home}>
                {it.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="md:hidden"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <FiX /> : <FiMenu />}
            </Button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-border/60 bg-bg/60 backdrop-blur"
          >
            <Container className="py-3">
              <div className="grid gap-2">
                {items.map((it) => (
                  <NavLink
                    key={it.to}
                    to={it.to}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-3 py-3 text-sm border transition',
                        isActive
                          ? 'bg-muted/60 text-fg border-border/60'
                          : 'text-muted-fg border-transparent hover:border-border/60 hover:bg-muted/30 hover:text-fg',
                      )
                    }
                    end={it.to === paths.home}
                  >
                    {it.label}
                  </NavLink>
                ))}
                <ThemeToggle className="w-full justify-start" />
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
