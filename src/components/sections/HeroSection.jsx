import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi'
import { FaReact, FaLaravel, FaHtml5, FaCss3Alt } from 'react-icons/fa'
import { SiTailwindcss } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { ParticleBackground } from '../ParticleBackground'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Badge } from '../ui/Badge'
import { useTypewriter } from '../../hooks/useTypewriter'
import { paths } from '../../routes/paths'
import profileImg from '../../assets/images/home.png'

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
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
            <Badge variant="primary">Available for freelance & Remote</Badge>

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
              <span className="inline-flex min-w-[15rem] items-center rounded-full border border-border/60 bg-muted/30 px-3 py-1 text-sm text-fg">
                <span className="font-semibold text-gradient">{text}</span>
                <motion.span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-[2px] rounded-full bg-primary"
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0.2, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                />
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
            <div className="relative mx-auto flex aspect-square w-full max-w-[410px] items-center justify-center">
              <div className="absolute inset-[5%] rounded-full bg-gradient-to-br from-primary/70 via-accent/50 to-primary/20 opacity-80 blur-[1px]" aria-hidden="true" />
              <div className="absolute inset-0 rounded-full border border-primary/20" aria-hidden="true" />
              <div className="absolute inset-[2.5%] rounded-full border border-dashed border-accent/35" aria-hidden="true" />
              <motion.div className="absolute inset-[2.5%]" aria-hidden="true" animate={shouldReduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}>
                {[
                  { Icon: FaReact, label: 'React.js', position: 'left-[44%] top-0', color: 'text-sky-400' },
                  { Icon: FaLaravel, label: 'Laravel', position: 'right-[4%] top-[24%]', color: 'text-red-500' },
                  { Icon: FaHtml5, label: 'HTML', position: 'right-[10%] bottom-[13%]', color: 'text-orange-500' },
                  { Icon: FaCss3Alt, label: 'CSS', position: 'left-[13%] bottom-[7%]', color: 'text-blue-500' },
                  { Icon: SiTailwindcss, label: 'Tailwind CSS', position: 'left-0 top-[35%]', color: 'text-cyan-400' },
                ].map(({ Icon, label, position, color }) => (
                  <motion.span
                    key={label}
                    className={`absolute flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-bg/90 text-xl shadow-premium backdrop-blur ${position} ${color}`}
                    aria-label={label}
                    animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                    transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                  >
                    <Icon />
                  </motion.span>
                ))}
              </motion.div>
              <div className="absolute left-[8%] top-[23%] h-8 w-8 rounded-full border border-accent/40 bg-accent/10 blur-[0.5px]" aria-hidden="true" />
              <div className="absolute bottom-[19%] right-[5%] h-5 w-5 rounded-full bg-primary/20 blur-[1px]" aria-hidden="true" />
              <div className="relative h-[78%] w-[78%] overflow-hidden rounded-full border-[5px] border-bg/80 bg-muted shadow-premium ring-1 ring-white/20">
                <img src={profileImg} alt="Manoj Khadka" className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]" loading="eager" />
              </div>
              <div className="absolute bottom-[7%] left-1/2 w-[76%] -translate-x-1/2 rounded-2xl border border-border/60 bg-bg/85 px-4 py-3 text-center shadow-premium backdrop-blur-md">
                <div className="text-sm font-semibold text-fg">Frontend / Full Stack Developer</div>
                <div className="text-xs text-muted-fg">React • Next.js • Laravel • Tailwind • Node.js</div>
              </div>
            </div>          </motion.div>
        </div>
      </Container>
    </section>
  )
}
