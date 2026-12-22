import { NavLink, Outlet } from 'react-router-dom'
import { FiBriefcase, FiFileText, FiGrid, FiLogOut, FiMail, FiTrendingUp, FiUploadCloud } from 'react-icons/fi'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { cn } from '../utils/cn'
import { paths } from '../routes/paths'
import { useAuth } from '../context/AuthContext'

function navClass({ isActive }) {
  return cn(
    'flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition border',
    isActive
      ? 'bg-muted/60 text-fg border-border/60'
      : 'text-muted-fg border-transparent hover:border-border/60 hover:bg-muted/30 hover:text-fg',
  )
}

export function AdminLayout() {
  const { logout, user } = useAuth()

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border/60 bg-bg/60 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/80 to-accent/80 text-white shadow-premium">
              A
            </div>
            <div>
              <div className="text-sm font-semibold text-fg">Admin</div>
              <div className="text-xs text-muted-fg">{user?.email || 'Signed in'}</div>
            </div>
          </div>

          <Button variant="ghost" size="sm" onClick={logout}>
            <FiLogOut />
            Logout
          </Button>
        </Container>
      </div>

      <Container className="grid gap-6 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="glass rounded-2xl p-4 shadow-premium h-fit">
          <div className="text-xs font-semibold text-muted-fg">Manage</div>
          <nav className="mt-3 grid gap-2">
            <NavLink to={paths.admin} end className={navClass}>
              <FiGrid />
              Dashboard
            </NavLink>
            <NavLink to={paths.adminProjects} className={navClass}>
              <FiBriefcase />
              Projects
            </NavLink>
            <NavLink to={paths.adminBlogs} className={navClass}>
              <FiFileText />
              Blog Posts
            </NavLink>
            <NavLink to={paths.adminSkills} className={navClass}>
              <FiTrendingUp />
              Skills
            </NavLink>
            <NavLink to={paths.adminExperiences} className={navClass}>
              <FiTrendingUp />
              Experience
            </NavLink>
            <NavLink to={paths.adminMessages} className={navClass}>
              <FiMail />
              Messages
            </NavLink>
            <NavLink to={paths.adminResumes} className={navClass}>
              <FiUploadCloud />
              Resume
            </NavLink>
          </nav>
        </aside>

        <section className="min-w-0">
          <Outlet />
        </section>
      </Container>
    </div>
  )
}
