'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics-events'

type Heading = { id: string; label: string; level: number }

export function ArticleNavigation({ headings, slug }: { headings: Heading[]; slug: string }) {
  const topLevel = headings.filter((heading) => heading.level === 2)
  const entries = topLevel.length >= 2 ? topLevel : headings

  useEffect(() => {
    const body = document.getElementById('article-content')
    if (!body) return

    const onScroll = () => {
      const { top, height } = body.getBoundingClientRect()
      if (!height || (window.innerHeight - top) / height < 0.75) return
      trackEvent('scroll_depth_75', { article_slug: slug })
      window.removeEventListener('scroll', onScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [slug])

  if (!entries.length) return null

  return <>
    <details className="mb-6 rounded-xl border border-[#0a241b]/15 bg-[#f4f7f4] p-4 lg:hidden">
      <summary className="focus-ring cursor-pointer text-sm font-bold">On this page</summary>
      <Contents entries={entries} slug={slug} />
    </details>
    <div className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border border-[#0a241b]/15 bg-[#f4f7f4] p-5 lg:block lg:[grid-area:toc]">
      <p className="text-sm font-bold">On this page</p>
      <Contents entries={entries} slug={slug} />
    </div>
  </>
}

function Contents({ entries, slug }: { entries: Heading[]; slug: string }) {
  return <nav aria-label="On this page" className="mt-3">
    <ul className="space-y-2 text-sm leading-5 text-muted">
      {entries.map(({ id, label }) => (
        <li key={id}>
          <a href={'#' + id} className="focus-ring block break-words hover:text-blue hover:underline" onClick={() => trackEvent('toc_click', { article_slug: slug, heading: id })}>{label}</a>
        </li>
      ))}
    </ul>
  </nav>
}
