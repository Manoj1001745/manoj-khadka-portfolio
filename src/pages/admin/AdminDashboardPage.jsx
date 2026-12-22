import { useEffect, useState } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Card, CardBody, CardHeader } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Skeleton'
import { adminService } from '../../services/adminService'
import { apiErrorMessage } from '../../services/apiClient'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    adminService
      .analytics()
      .then((res) => {
        if (!mounted) return
        setData(res?.data || null)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err)
      })
      .finally(() => {
        if (!mounted) return
        setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  const stats = data?.stats || {
    projects: 0,
    blogs: 0,
    skills: 0,
    experiences: 0,
    messages: 0,
  }

  const monthly = data?.monthly_messages || []

  const chartData = {
    labels: monthly.map((m) => m.label),
    datasets: [
      {
        label: 'Messages',
        data: monthly.map((m) => m.count),
        backgroundColor: 'rgba(124, 58, 237, 0.45)',
        borderColor: 'rgba(124, 58, 237, 0.9)',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, ticks: { precision: 0 } },
    },
  }

  return (
    <div className="grid gap-6">
      <div>
        <div className="text-xl font-semibold text-fg">Dashboard</div>
        <div className="mt-1 text-sm text-muted-fg">Quick analytics for your portfolio content.</div>
      </div>

      {error ? (
        <div className="glass rounded-2xl p-5 text-sm text-rose-300">{apiErrorMessage(error)}</div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-5">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="mt-3 h-7 w-16" />
              </div>
            ))
          : [
              { label: 'Projects', value: stats.projects },
              { label: 'Blog Posts', value: stats.blogs },
              { label: 'Skills', value: stats.skills },
              { label: 'Experience', value: stats.experiences },
              { label: 'Messages', value: stats.messages },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5 shadow-premium">
                <div className="text-xs text-muted-fg">{s.label}</div>
                <div className="mt-2 text-2xl font-semibold text-fg">{s.value}</div>
              </div>
            ))}
      </div>

      <Card>
        <CardHeader>
          <div className="text-sm font-semibold text-fg">Messages (Last 6 months)</div>
          <div className="mt-1 text-xs text-muted-fg">Helps track inbound contact volume.</div>
        </CardHeader>
        <CardBody>
          {loading ? <Skeleton className="h-[260px] w-full" /> : <Bar data={chartData} options={options} />}
        </CardBody>
      </Card>
    </div>
  )
}
