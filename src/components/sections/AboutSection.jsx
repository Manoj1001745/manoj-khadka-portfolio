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
    <section id="about" className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <motion.h2
              className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.35 }}
            >
              About <span className="text-gradient">Me</span>
            </motion.h2>
            <motion.p
              className="mt-4 text-sm leading-relaxed text-muted-fg"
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
                    className="glass rounded-2xl p-5 shadow-premium"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-muted/60 text-fg border border-border/60">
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
                <div className="grid gap-4 text-sm text-muted-fg">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-fg">Bachelor in Information Technology (BIT)</span>
                      <span className="text-xs">2023 – Present</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-fg">Himalayan Whitehouse College</div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-fg">+2 in Science</span>
                      <span className="text-xs">2021 – 2023</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-fg">Premier Int&apos;l College</div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-fg">School Leaving Certificate (SLC)</span>
                      <span className="text-xs">2008 – 2021</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-fg">Shree Birendra Jyoti Secondary School</div>
                  </div>
                </div>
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
