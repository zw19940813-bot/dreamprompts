import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Pagination } from '@/components/pagination'
import { PostCard } from '@/components/post-card'
import { Breadcrumbs, StructuredData } from '@/components/structured-data'
import { guideTopics } from '@/lib/guide-topics'
import { guidePageSize, pageNumber, pagePath } from '@/lib/pagination'
import { getPosts } from '@/lib/sanity'
import { absoluteUrl, pageMetadata } from '@/lib/site'

const description = 'Browse AI video prompt guides for Seedance, camera movement, storyboard planning, scene consistency, and reverse prompting.'
type Params = { page?: string | string[] }

export async function generateMetadata({ searchParams }: { searchParams: Params }): Promise<Metadata> {
  const page = pageNumber(searchParams.page) ?? 1
  const title = 'AI Video Prompt Guides & Workflows' + (page > 1 ? ' – Page ' + page : '')
  return pageMetadata(title, description, pagePath('/posts', page))
}

export default async function PostsPage({ searchParams }: { searchParams: Params }) {
  const page = pageNumber(searchParams.page)
  if (!page) notFound()
  const posts = await getPosts()
  const totalPages = Math.max(1, Math.ceil(posts.length / guidePageSize))
  if (page > totalPages) notFound()

  const start = (page - 1) * guidePageSize
  const currentPosts = posts.slice(start, start + guidePageSize)
  const url = pagePath('/posts', page)
  const publishedSlugs = new Set(posts.map((post) => post.slug))
  const topics = guideTopics.filter(({ slug }) => publishedSlugs.has(slug))

  return (
    <section className="container-shell py-10 md:py-14">
      <Breadcrumbs items={page > 1 ? [{ name: 'Guides', path: '/posts' }, { name: 'Page ' + page, path: url }] : [{ name: 'Guides', path: url }]} />
      <StructuredData data={{
        '@type': 'CollectionPage', name: 'AI Video Prompt Guides', url: absoluteUrl(url), description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: currentPosts.map((post, index) => ({
            '@type': 'ListItem', position: start + index + 1, url: absoluteUrl('/posts/' + post.slug), name: post.title,
          })),
        },
      }} />
      <div className="mb-8 max-w-3xl">
        <h1 className="serif text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl">AI video prompt guides & workflows</h1>
        <p className="mt-4 text-base leading-7 text-muted md:text-lg">Use these guides when you need to turn a rough concept into a shot you can describe, test, and revise. Start with a storyboard to plan the sequence, then use the camera movement guide to define what changes in each shot. The scene consistency workflow helps carry characters, wardrobe, and lighting across cuts. If you are working from existing footage, the reverse prompting guide shows how to capture timing, action, and sound in a structured brief.</p>
        {topics.length > 0 && <div className="mt-5 flex flex-wrap gap-2" aria-label="Guide topics">
          {topics.map(({ slug, name }) => <Link className="focus-ring rounded-full border border-[#0a241b]/20 px-3 py-1.5 text-xs font-semibold hover:bg-soft" key={slug} href={'/posts/' + slug}>{name}</Link>)}
        </div>}
      </div>
      {currentPosts.length
        ? <div className="grid gap-5 md:grid-cols-3">{currentPosts.map((post) => <PostCard key={post._id} post={post} heading="h2" />)}</div>
        : <p className="text-muted">The guide collection is being prepared.</p>}
      <Pagination path="/posts" page={page} totalPages={totalPages} />
    </section>
  )
}
