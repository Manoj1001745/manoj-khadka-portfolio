import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { paths } from './paths'

export function ProtectedRoute() {
  const { isAuthenticated, isBootstrapping } = useAuth()
  const location = useLocation()

  if (isBootstrapping) {
    return (
      <div className="min-h-[60vh] grid place-items-center text-sm text-muted-fg">
        Loading…
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={paths.adminLogin} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
