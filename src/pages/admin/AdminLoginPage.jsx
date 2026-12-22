import { useMemo, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Container } from '../../components/ui/Container'
import { Card, CardBody, CardHeader } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { HelperText, Input, Label } from '../../components/ui/Field'
import { useAuth } from '../../context/AuthContext'
import { paths } from '../../routes/paths'
import { apiErrorMessage } from '../../services/apiClient'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password is required'),
})

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth()
  const location = useLocation()
  const from = location.state?.from || paths.admin

  const [submitting, setSubmitting] = useState(false)

  const defaultValues = useMemo(() => ({ email: '', password: '' }), [])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues, resolver: zodResolver(schema) })

  const onSubmit = async (values) => {
    setSubmitting(true)
    try {
      await login(values)
      toast.success('Welcome back!')
    } catch (err) {
      toast.error(apiErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (isAuthenticated) return <Navigate to={from} replace />

  return (
    <div className="min-h-screen bg-bg grid place-items-center py-16">
      <Container className="max-w-xl">
        <Card>
          <CardHeader>
            <div className="text-sm font-semibold text-fg">Admin Login</div>
            <div className="mt-1 text-xs text-muted-fg">Secure access powered by Laravel Sanctum tokens.</div>
          </CardHeader>
          <CardBody>
            <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="admin@portfolio.test" {...register('email')} />
                {errors.email?.message ? <HelperText className="text-rose-400">{errors.email.message}</HelperText> : null}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
                {errors.password?.message ? (
                  <HelperText className="text-rose-400">{errors.password.message}</HelperText>
                ) : null}
              </div>

              <Button type="submit" disabled={submitting}>
                {submitting ? 'Signing in…' : 'Sign in'}
              </Button>

              <div className="text-xs text-muted-fg">
                Default local credentials will be seeded by the backend: <span className="text-fg">admin@portfolio.test</span> /{' '}
                <span className="text-fg">password</span>
              </div>
            </form>
          </CardBody>
        </Card>
      </Container>
    </div>
  )
}
