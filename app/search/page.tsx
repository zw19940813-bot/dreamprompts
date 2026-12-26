import Link from 'next/link'
import { PostCard } from '@/components/post-card'
import { SearchForm } from '@/components/search-form'
import { Breadcrumbs } from '@/components/structured-data'
import { findGuides } from '@/lib/guide-topics'
import { getPosts } from '@/lib/sanity'
import { pageMetadata } from '@/lib/site'

export const metadata = {
  ...pageMetadata('Search Guides', 'Search video prompt engineering guides and workflows.', '/search'),
  robots: { index: false, follow: true },
}

export default async function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const query = typeof searchParams.q === 'string' ? searchParams.q.trim().slice(0, 100) : ''
  const results = query ? findGuides(await getPosts(), query) : []

  return (
    <section className="container-shell py-10 md:py-14">
      <Breadcrumbs items={[{ name: 'Search', path: '/search' }]} />
      <h1 className="serif text-4xl font-bold">Search video prompt guides</h1>
      <div className="mt-5 max-w-xl"><SearchForm query={query} /></div>
      {query && <p className="mt-8 break-words text-sm text-muted">{results.length} {results.length === 1 ? 'guide' : 'guides'} matching “{query}”</p>}
      {results.length > 0
        ? <div className="mt-5 grid gap-5 md:grid-cols-3">{results.map((post) => <PostCard key={post._id} post={post} heading="h2" />)}</div>
        : <p className="mt-5 text-sm text-muted"><Link href="/posts" className="text-link">Browse all workflow guides</Link></p>}
    </section>
  )
}
