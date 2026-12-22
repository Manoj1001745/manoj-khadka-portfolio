import { motion } from 'framer-motion'
import { FiCode, FiDatabase, FiLayout, FiTool } from 'react-icons/fi'
import { Container } from '../ui/Container'
import { Card, CardBody, CardHeader } from '../ui/Card'
import { Badge } from '../ui/Badge'

const groups = [
  {
    icon: FiLayout,
    title: 'Frontend',
    items: [
      { name: 'HTML', level: 92 },
      { name: 'CSS', level: 90 },
      { name: 'Bootstrap', level: 78 },
      { name: 'JavaScript', level: 90 },
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 84 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    icon: FiDatabase,
    title: 'Backend',
    items: [
      { name: 'Laravel', level: 82 },
      { name: 'Node.js', level: 74 },
      { name: 'REST APIs', level: 86 },
      { name: 'MySQL', level: 78 },
    ],
  },
  {
    icon: FiTool,
    title: 'Tools',
    items: [
      { name: 'Git/GitHub', level: 86 },
      { name: 'Vite', level: 84 },
      { name: 'CI/CD Basics', level: 70 },
      { name: 'Testing Mindset', level: 72 },
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.35 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Skills & <span className="text-gradient">Toolkit</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-fg">
            I have frontend development skills in HTML, CSS, JavaScript, and modern frameworks like React.js and
            Next.js. I’m also familiar with Tailwind CSS, responsive design, and Git/GitHub for version control.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {groups.map((g, idx) => {
            const Icon = g.icon
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-fg">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-muted/40">
                            <Icon />
                          </span>
                          {g.title}
                        </div>
                        <div className="mt-1 text-xs text-muted-fg">Hover cards • progress indicators</div>
                      </div>
                      <Badge variant="primary">
                        <FiCode />
                        {g.items.length}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardBody>
                    <div className="grid gap-3">
                      {g.items.map((it) => (
                        <div
                          key={it.name}
                          className="rounded-2xl border border-border/60 bg-muted/20 p-3 transition hover:bg-muted/35"
                        >
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-fg">{it.name}</span>
                            <span className="text-xs text-muted-fg">{it.level}%</span>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-muted/60 border border-border/60 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-primary to-accent"
                              style={{ width: `${it.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
