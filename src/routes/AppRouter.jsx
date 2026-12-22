import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import PropTypes from 'prop-types'
import { PublicLayout } from '../layouts/PublicLayout'
import { AdminLayout } from '../layouts/AdminLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { paths } from './paths'

const HomePage = lazy(() => import('../pages/HomePage.jsx'))
const ProjectsPage = lazy(() => import('../pages/ProjectsPage.jsx'))
const ProjectDetailsPage = lazy(() => import('../pages/ProjectDetailsPage.jsx'))
const BlogPage = lazy(() => import('../pages/BlogPage.jsx'))
const BlogDetailsPage = lazy(() => import('../pages/BlogDetailsPage.jsx'))
const ContactPage = lazy(() => import('../pages/ContactPage.jsx'))

const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage.jsx'))
const AdminDashboardPage = lazy(() => import('../pages/admin/AdminDashboardPage.jsx'))
const AdminProjectsPage = lazy(() => import('../pages/admin/AdminProjectsPage.jsx'))
const AdminBlogsPage = lazy(() => import('../pages/admin/AdminBlogsPage.jsx'))
const AdminSkillsPage = lazy(() => import('../pages/admin/AdminSkillsPage.jsx'))
const AdminExperiencesPage = lazy(() => import('../pages/admin/AdminExperiencesPage.jsx'))
const AdminMessagesPage = lazy(() => import('../pages/admin/AdminMessagesPage.jsx'))
const AdminResumePage = lazy(() => import('../pages/admin/AdminResumePage.jsx'))

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

PageTransition.propTypes = {
  children: PropTypes.node,
}

export function AppRouter() {
  const location = useLocation()

  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] grid place-items-center text-sm text-muted-fg">Loading…</div>
      }
    >
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<PublicLayout />}>
            <Route
              path={paths.home}
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            <Route
              path={paths.projects}
              element={
                <PageTransition>
                  <ProjectsPage />
                </PageTransition>
              }
            />
            <Route
              path={paths.projectDetails(':slug')}
              element={
                <PageTransition>
                  <ProjectDetailsPage />
                </PageTransition>
              }
            />
            <Route
              path={paths.blog}
              element={
                <PageTransition>
                  <BlogPage />
                </PageTransition>
              }
            />
            <Route
              path={paths.blogDetails(':slug')}
              element={
                <PageTransition>
                  <BlogDetailsPage />
                </PageTransition>
              }
            />
            <Route
              path={paths.contact}
              element={
                <PageTransition>
                  <ContactPage />
                </PageTransition>
              }
            />
          </Route>

          <Route
            path={paths.adminLogin}
            element={
              <PageTransition>
                <AdminLoginPage />
              </PageTransition>
            }
          />

          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path={paths.admin} element={<AdminDashboardPage />} />
              <Route path={paths.adminProjects} element={<AdminProjectsPage />} />
              <Route path={paths.adminBlogs} element={<AdminBlogsPage />} />
              <Route path={paths.adminSkills} element={<AdminSkillsPage />} />
              <Route path={paths.adminExperiences} element={<AdminExperiencesPage />} />
              <Route path={paths.adminMessages} element={<AdminMessagesPage />} />
              <Route path={paths.adminResumes} element={<AdminResumePage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to={paths.home} replace />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  )
}
