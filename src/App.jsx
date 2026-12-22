import { Helmet } from 'react-helmet-async'
import { AppRouter } from './routes/AppRouter'

export default function App() {
  return (
    <>
      <Helmet>
        <title>Manoj Khadka — Frontend / Full Stack Developer</title>
        <meta
          name="description"
          content="Premium developer portfolio for Manoj Khadka — React, Next.js, Laravel, Tailwind CSS."
        />
        <meta name="theme-color" content="#7c3aed" />
        <meta property="og:title" content="Manoj Khadka — Developer Portfolio" />
        <meta
          property="og:description"
          content="Award‑style portfolio with projects, blog, and contact."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <AppRouter />
    </>
  )
}
