import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { Input, Label } from '../components/ui/Field'
import { Badge } from '../components/ui/Badge'
import { Skeleton } from '../components/ui/Skeleton'
import { Pagination } from '../components/ui/Pagination'
import { BlogCard } from '../components/BlogCard'
import { useBlogs } from '../hooks/useBlogs'
import { apiErrorMessage } from '../services/apiClient'

const EMPTY_POSTS = []

export default function BlogPage() {
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page') || '1') || 1
  const search = params.get('search') || ''
  const category = params.get('category') || ''

  const { data, loading, error } = useBlogs({ page, perPage: 6, search, category })

  const posts = data?.data || EMPTY_POSTS
  const meta = data?.meta || {}

  const categories = useMemo(() => {
    const fromApi = (data?.filters?.categories || []).filter(Boolean)
    if (fromApi.length) return fromApi

    const set = new Set()
    for (const p of posts) if (p?.category?.name) set.add(p.category.name)
    return Array.from(set)
  }, [data?.filters?.categories, posts])

  const setQuery = (next) => {
    const merged = {
      page: '1',
      search,
      category,
      ...Object.fromEntries(params.entries()),
      ...next,
    }
    for (const k of Object.keys(merged)) {
      const v = merged[k]
      if (v === '' || v == null) delete merged[k]
    }
    setParams(merged)
  }

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Blog <span className="text-gradient">Articles</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-fg">
            Articles are served from the Laravel API with Markdown support, search and categories.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_260px]">
          <div className="grid gap-2">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              value={search}
              placeholder="Search posts…"
              onChange={(e) => setQuery({ search: e.target.value, page: '1' })}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <select
              id="category"
              value={category}
              onChange={(e) => setQuery({ category: e.target.value, page: '1' })}
              className="h-11 w-full rounded-xl bg-card/40 px-4 text-sm text-fg border border-border/60 focus:outline-none focus:ring-2 focus:ring-ring/60"
            >
              <option value="">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge variant="primary">Total: {meta.total ?? posts.length}</Badge>
          {search ? <Badge>Search: “{search}”</Badge> : null}
          {category ? <Badge variant="accent">Category: {category}</Badge> : null}
        </div>

        {error ? (
          <div className="mt-8 glass rounded-2xl p-6 text-sm text-rose-300">{apiErrorMessage(error)}</div>
        ) : null}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl p-5 grid gap-3">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))
            : posts.map((p) => <BlogCard key={p.id} post={p} />)}
        </div>

        <div className="mt-10 flex items-center justify-between gap-4">
          <Pagination
            page={meta.current_page || page}
            totalPages={meta.last_page || 1}
            onPageChange={(p) => setQuery({ page: String(p) })}
          />
          <div className="text-xs text-muted-fg">
            Showing {posts.length} of {meta.total ?? posts.length}
          </div>
        </div>
      </Container>
    </div>
  )
}
