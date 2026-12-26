import Link from 'next/link'
import { absoluteUrl } from '@/lib/site'

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
  }} />
}

type Crumb = { name: string; path: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ name: 'Home', path: '/' }, ...items]

  return <>
    <StructuredData data={{
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(({ name, path }, index) => ({
        '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(path),
      })),
    }} />
    <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map(({ name, path }, index) => (
          <li key={path} className="inline-flex min-w-0 items-baseline gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === crumbs.length - 1
              ? <span aria-current="page" className="text-ink">{name}</span>
              : <Link href={path} className="focus-ring hover:underline">{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  </>
}
