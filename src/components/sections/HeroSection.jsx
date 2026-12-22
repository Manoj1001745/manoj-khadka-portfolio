import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { ParticleBackground } from '../ParticleBackground'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Badge } from '../ui/Badge'
import { useTypewriter } from '../../hooks/useTypewriter'
import { paths } from '../../routes/paths'
import profileImg from '../../assets/images/home.png'

export function HeroSection() {
  const { text } = useTypewriter(['React.js', 'Next.js', 'Laravel', 'Tailwind CSS', 'API Integration'], {
    typeMs: 44,
    deleteMs: 26,
    pauseMs: 950,
  })

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(900px 520px at 20% 20%, rgba(124,58,237,0.28), transparent 60%), radial-gradient(900px 520px at 78% 40%, rgba(34,211,238,0.18), transparent 65%), radial-gradient(900px 520px at 50% 95%, rgba(244,63,94,0.14), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <ParticleBackground className="opacity-[0.8]" />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Badge variant="primary">Available for freelance • Remote</Badge>

            <motion.h1
              className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              Hi, I’m <span className="text-gradient">Manoj Khadka</span>.
              <span className="block text-muted-fg">I build premium web experiences.</span>
            </motion.h1>

            <motion.p
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted-fg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.06 }}
            >
              I turn ideas into clear, responsive web experiences. I work across the interface and the API, with a
              focus on thoughtful details, reliable performance, and making each screen feel easy to use.
            </motion.p>

            <motion.div
              className="mt-6 flex flex-wrap items-center gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.12 }}
            >
              <span className="text-sm text-muted-fg">Currently working with</span>
              <span className="inline-flex items-center rounded-full border border-border/60 bg-muted/30 px-3 py-1 text-sm text-fg">
                <span className="font-semibold">{text}</span>
                <span className="ml-2 inline-block h-4 w-[1px] bg-border/70" />
                <span className="text-muted-fg">and more</span>
              </span>
            </motion.div>

            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.18 }}
            >
              <Button as={Link} to={paths.projects} size="lg">
                View Projects
                <FiArrowRight />
              </Button>
              <Button as="a" href="#contact" variant="ghost" size="lg">
                Let’s Talk
              </Button>
              <Button as="a" href="/CV/MY%20CV%20(manoj%20khadka).pdf" variant="subtle" size="lg">
                <FiDownload />
                Download Resume
              </Button>
            </motion.div>

            <motion.div
              className="mt-7 flex items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.24 }}
            >
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2 text-sm text-fg hover:bg-muted/60"
                href="https://github.com/Manoj1001745"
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
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.12 }}
          >
            <div className="glass relative overflow-hidden rounded-3xl p-4 shadow-premium">
              <div className="absolute inset-0 opacity-70" aria-hidden="true">
                <div className="absolute -left-10 top-0 h-52 w-52 rounded-full bg-primary/25 blur-3xl" />
                <div className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-accent/20 blur-3xl" />
              </div>
              <img
                src={profileImg}
                alt="Manoj Khadka"
                className="relative mx-auto h-[320px] w-[320px] animate-floaty rounded-2xl object-cover"
                loading="eager"
              />
              <div className="relative mt-4 grid gap-2">
                <div className="text-center text-sm font-semibold text-fg">Frontend / Full Stack Developer</div>
                <div className="text-center text-xs text-muted-fg">
                  React • Next.js • Laravel • Tailwind • Node.js
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
