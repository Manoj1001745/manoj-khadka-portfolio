import { motion } from 'framer-motion'
import { FiBox, FiLayers, FiPenTool, FiZap } from 'react-icons/fi'
import { Container } from '../ui/Container'

const services = [
  {
    icon: FiLayers,
    title: 'Frontend Development',
    desc: 'Premium, responsive React interfaces with reusable components, clean animations and accessibility baked in.',
    bullets: ['Design systems', 'Performance', 'SEO + metadata', 'Motion UI'],
  },
  {
    icon: FiBox,
    title: 'Full Stack Development',
    desc: 'End‑to‑end delivery: Laravel APIs, MySQL, admin dashboards, and polished frontend integration.',
    bullets: ['REST APIs', 'Auth with Sanctum', 'File uploads', 'Admin tools'],
  },
  {
    icon: FiPenTool,
    title: 'UI/UX Design',
    desc: 'Minimal, futuristic, glassmorphism‑inspired designs with strong typography and high-quality spacing.',
    bullets: ['Wireframes', 'Interactions', 'Microcopy', 'Consistency'],
  },
  {
    icon: FiZap,
    title: 'API Integration',
    desc: 'Reliable API client layers with error handling, caching strategies, and secure auth flows.',
    bullets: ['Axios layer', 'Token handling', 'Validation', 'Monitoring-ready'],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.35 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Services with <span className="text-gradient">Product Quality</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-fg">
            I focus on outcomes: fast pages, clean UX, reliable APIs, and maintainable code.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((s, idx) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                className="glass rounded-2xl p-6 shadow-premium"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border/60 bg-muted/40 text-fg">
                    <Icon />
                  </div>
                  <div>
                    <div className="text-base font-semibold text-fg">{s.title}</div>
                    <p className="mt-2 text-sm text-muted-fg">{s.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.bullets.map((b) => (
                        <span
                          key={b}
                          className="rounded-full border border-border/60 bg-muted/20 px-3 py-1 text-xs text-fg"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
