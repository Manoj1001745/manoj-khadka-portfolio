import { motion } from 'framer-motion'
import { FiAward, FiBookOpen, FiBriefcase, FiCode } from 'react-icons/fi'
import { Container } from '../ui/Container'
import { Card, CardBody, CardHeader } from '../ui/Card'
import { Badge } from '../ui/Badge'

const timeline = [
  {
    icon: FiCode,
    title: 'Building modern UI systems',
    meta: 'React • Tailwind • Framer Motion',
    body: 'I craft premium interfaces with reusable components, animation systems, and clean layout primitives that scale.',
  },
  {
    icon: FiBriefcase,
    title: 'Full-stack delivery mindset',
    meta: 'Laravel • REST APIs • MySQL',
    body: 'I design backend APIs with clear boundaries (service/repository layers) and integrate them into responsive frontends.',
  },
  {
    icon: FiAward,
    title: 'Performance & quality',
    meta: 'SEO • Accessibility • DX',
    body: 'I optimize for Core Web Vitals, accessible UI patterns, and fast iteration through clean architecture and tooling.',
  },
]

const skillBars = [
  { label: 'React & Ecosystem', value: 92 },
  { label: 'UI/UX + Motion', value: 88 },
  { label: 'Laravel + REST APIs', value: 82 },
  { label: 'Engineering Practices', value: 86 },
]

const techCards = [
  { label: 'React.js', hint: 'Component architecture, routing, state, performance' },
  { label: 'Next.js', hint: 'SSR/SSG patterns, SEO, caching and edge delivery' },
  { label: 'Laravel', hint: 'Sanctum auth, resources, validation, layered services' },
  { label: 'Tailwind CSS', hint: 'Design tokens, responsive systems, clean UI' },
  { label: 'Node.js', hint: 'Tooling, build systems, automation scripts' },
  { label: 'Git/GitHub', hint: 'Branch workflows, clean commits, collaboration' },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <Container>
        <div className="mb-10 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-primary to-accent" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-fg">A little about me</span>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <motion.h2
              className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.35 }}
            >
              About <span className="text-gradient">Me</span>
            </motion.h2>
            <motion.p
              className="mt-5 max-w-xl border-l-2 border-primary/40 pl-5 text-base leading-7 text-muted-fg"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              I’m a passionate frontend developer with a strong interest in creating clean, responsive, and
              user-friendly web interfaces. I specialize in HTML, CSS, JavaScript, React.js, and Next.js, and have
              experience with Tailwind CSS and Git. I enjoy learning new technologies and building real-world
              projects to sharpen my skills.
            </motion.p>

            <div className="mt-6 grid gap-4">
              {timeline.map((t, idx) => {
                const Icon = t.icon
                return (
                  <motion.div
                    key={t.title}
                    className="glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-premium"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-fg">
                        <Icon />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-fg">{t.title}</div>
                        <div className="mt-1 text-xs text-muted-fg">{t.meta}</div>
                        <div className="mt-2 text-sm text-muted-fg">{t.body}</div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-fg">Education</div>
                    <div className="text-xs text-muted-fg">Always learning, always improving.</div>
                  </div>
                  <Badge variant="accent">
                    <FiBookOpen /> Learning
                  </Badge>
                </div>
              </CardHeader>
              <CardBody>
                <ol className="relative ml-2 grid gap-5 border-l border-primary/25 pl-5 text-sm">
                  {[
                    { degree: 'Bachelor in Information Technology (BIT)', school: 'Himalayan Whitehouse College', years: '2023 – Present', current: true },
                    { degree: '+2 in Science', school: "Premier Int'l College", years: '2021 – 2023' },
                    { degree: 'School Leaving Certificate (SLC)', school: 'Shree Birendra Jyoti Secondary School', years: '2008 – 2021' },
                  ].map((item) => (
                    <li key={item.degree} className="relative">
                      <span className={`absolute -left-[1.58rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg ${item.current ? 'bg-primary ring-4 ring-primary/15' : 'bg-muted-fg/50'}`} aria-hidden="true" />
                      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                        <span className="font-semibold leading-snug text-fg">{item.degree}</span>
                        <span className="shrink-0 rounded-full border border-border/60 bg-muted/30 px-2 py-0.5 text-[11px] text-muted-fg">{item.years}</span>
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-muted-fg">{item.school}</div>
                      {item.current ? <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Currently studying</div> : null}
                    </li>
                  ))}
                </ol>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <div className="text-sm font-semibold text-fg">Strengths</div>
                <div className="mt-1 text-xs text-muted-fg">Skill bars animated on scroll.</div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-4">
                  {skillBars.map((s, idx) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-fg">{s.label}</span>
                        <span className="text-xs text-muted-fg">{s.value}%</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-muted/60 border border-border/60 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.value}%` }}
                          viewport={{ once: true, margin: '-120px' }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <div className="text-sm font-semibold text-fg">Technology Stack</div>
                <div className="mt-1 text-xs text-muted-fg">Hover for details.</div>
              </CardHeader>
              <CardBody>
                <div className="grid gap-3 sm:grid-cols-2">
                  {techCards.map((t, idx) => (
                    <motion.div
                      key={t.label}
                      className="rounded-2xl border border-border/60 bg-muted/20 p-4 transition hover:bg-muted/35"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                    >
                      <div className="text-sm font-semibold text-fg">{t.label}</div>
                      <div className="mt-1 text-xs text-muted-fg">{t.hint}</div>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  )
}
