import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Container } from '../ui/Container'
import { Card, CardBody, CardHeader } from '../ui/Card'
import { Button } from '../ui/Button'
import { HelperText, Input, Label, Textarea } from '../ui/Field'
import { apiErrorMessage } from '../../services/apiClient'
import { messageService } from '../../services/messageService'

const schema = z.object({
  name: z.string().min(2, 'Name is too short').max(80, 'Name is too long'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(3, 'Subject is too short').max(140, 'Subject is too long'),
  message: z.string().min(10, 'Message is too short').max(2000, 'Message is too long'),
})

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false)

  const defaultValues = useMemo(
    () => ({ name: '', email: '', subject: '', message: '' }),
    [],
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues, resolver: zodResolver(schema) })

  const onSubmit = async (values) => {
    setSubmitting(true)
    try {
      await messageService.sendMessage(values)
      toast.success('Message sent. I’ll get back to you soon!')
      reset(defaultValues)
    } catch (err) {
      toast.error(apiErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.35 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Let’s build something <span className="text-gradient">great</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-fg">
            Send a message and I’ll reply with next steps. Your details are safe — validated on both client and
            server.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <CardHeader>
              <div className="text-sm font-semibold text-fg">Contact Form</div>
              <div className="mt-1 text-xs text-muted-fg">Fast, validated, and API‑powered.</div>
            </CardHeader>
            <CardBody>
              <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" {...register('name')} />
                  {errors.name?.message ? <HelperText className="text-rose-400">{errors.name.message}</HelperText> : null}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
                  {errors.email?.message ? <HelperText className="text-rose-400">{errors.email.message}</HelperText> : null}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Project inquiry" {...register('subject')} />
                  {errors.subject?.message ? (
                    <HelperText className="text-rose-400">{errors.subject.message}</HelperText>
                  ) : null}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Tell me about your project…" {...register('message')} />
                  {errors.message?.message ? (
                    <HelperText className="text-rose-400">{errors.message.message}</HelperText>
                  ) : null}
                </div>

                <div className="flex items-center gap-3">
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Sending…' : 'Send Message'}
                  </Button>
                  <span className="text-xs text-muted-fg">Typically replies within 24 hours.</span>
                </div>
              </form>
            </CardBody>
          </Card>

          <div className="grid gap-6">
            <div className="glass rounded-2xl p-6 shadow-premium">
              <div className="text-sm font-semibold text-fg">Quick Notes</div>
              <ul className="mt-3 grid gap-2 text-sm text-muted-fg">
                <li>• Email: Khadkamanoj1001@gmail.com</li>
                <li>• Phone: +977-9742567416</li>
                <li>• Location: Bhaktapur, Nepal</li>
                <li>• Prefer clear scope and timelines</li>
                <li>• Strong focus on UI polish and performance</li>
                <li>• Clean API + admin systems when needed</li>
              </ul>
            </div>
            <div className="glass rounded-2xl p-6 shadow-premium">
              <div className="text-sm font-semibold text-fg">Working Stack</div>
              <p className="mt-2 text-sm text-muted-fg">
                React • Tailwind • Framer Motion • Laravel • MySQL
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
