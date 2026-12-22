import { useEffect, useMemo, useState } from 'react'
import { blogService } from '../services/blogService'

export function useBlogs({ page, perPage, search, category }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const params = useMemo(() => ({ page, perPage, search, category }), [page, perPage, search, category])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    blogService
      .list(params)
      .then((res) => {
        if (!mounted) return
        setData(res)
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
  }, [params])

  return { data, loading, error }
}
