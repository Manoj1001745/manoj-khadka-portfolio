import { Card, CardBody, CardHeader } from '../../components/ui/Card'

export default function AdminMessagesPage() {
  return (
    <div className="grid gap-6">
      <div>
        <div className="text-xl font-semibold text-fg">Messages</div>
        <div className="mt-1 text-sm text-muted-fg">View messages submitted via your contact form.</div>
      </div>

      <Card>
        <CardHeader>
          <div className="text-sm font-semibold text-fg">Coming soon</div>
          <div className="mt-1 text-xs text-muted-fg">This admin page hasn’t been implemented yet.</div>
        </CardHeader>
        <CardBody>
          <div className="text-sm text-muted-fg">Add inbox UI for messages here.</div>
        </CardBody>
      </Card>
    </div>
  )
}
