import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { ScrollProgressBar } from '../components/ScrollProgressBar'
import { BackToTop } from '../components/BackToTop'

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-bg">
      <ScrollProgressBar />

      <div className="fixed inset-0 -z-10 bg-grid opacity-[0.35]" aria-hidden="true" />

      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
