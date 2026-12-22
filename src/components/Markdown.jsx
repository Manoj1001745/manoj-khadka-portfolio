import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export function Markdown({ content }) {
  return (
    <div className="prose max-w-none prose-headings:text-fg prose-p:text-muted-fg prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-fg prose-code:text-fg prose-code:bg-muted/40 prose-code:px-1 prose-code:py-0.5 prose-code:rounded-md prose-pre:bg-muted/25 prose-pre:border prose-pre:border-border/60">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content || ''}</ReactMarkdown>
    </div>
  )
}
