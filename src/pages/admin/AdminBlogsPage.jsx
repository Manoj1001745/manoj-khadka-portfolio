import { Card, CardBody, CardHeader } from '../../components/ui/Card'

export default function AdminBlogsPage() {
  return (
    <div className="grid gap-6">
      <div>
        <div className="text-xl font-semibold text-fg">Blog Posts</div>
        <div className="mt-1 text-sm text-muted-fg">Manage your blog content.</div>
      </div>

      <Card>
        <CardHeader>
          <div className="text-sm font-semibold text-fg">Coming soon</div>
          <div className="mt-1 text-xs text-muted-fg">This admin page hasn’t been implemented yet.</div>
        </CardHeader>
        <CardBody>
          <div className="text-sm text-muted-fg">Add CRUD UI for blog posts here.</div>
        </CardBody>
      </Card>
    </div>
  )
}
