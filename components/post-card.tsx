import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/lib/types'
import { coverAlt } from '@/lib/article-images'

export function PostCard({ post, featured = false, heading = 'h3' }: {
  post: Post
  featured?: boolean
  heading?: 'h2' | 'h3'
}) {
  const Heading = heading
  const date = post.publishedAt.slice(0, 10)
  return (
    <article className={'group relative min-w-0 ' + (featured
      ? 'grid items-center gap-6 overflow-hidden rounded-2xl border border-[#0a241b]/10 bg-[#f4f7f4] md:grid-cols-2 md:gap-10'
      : 'flex h-full flex-col overflow-hidden rounded-xl border border-[#0a241b]/10 bg-white')}>
      <div className="relative aspect-video w-full min-w-0 overflow-hidden bg-[#0a241b]">
        {post.mainImage && <Image
          src={post.mainImage}
          alt={coverAlt(post)}
          fill
          priority={featured}
          sizes={featured ? '(max-width: 767px) 100vw, (max-width: 1220px) 50vw, 590px' : '(max-width: 767px) 100vw, (max-width: 1100px) 33vw, 390px'}
          className="object-cover"
        />}
      </div>
      <div className={featured ? 'min-w-0 p-5 pt-0 sm:p-7 sm:pt-0 md:py-7 md:pl-0' : 'flex flex-1 flex-col p-5'}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-muted">
          {post.categories?.[0]?.title && <span className="text-blue">{post.categories[0].title}</span>}
          {post.readingTime > 0 && <span>{post.readingTime} min read</span>}
        </div>
        <Heading className={'serif mt-3 text-balance break-words font-bold leading-tight ' + (featured ? 'text-3xl md:text-[2.5rem]' : 'text-[1.36rem]')}>
          <Link href={'/posts/' + post.slug} className="focus-ring after:absolute after:inset-0 after:content-[''] group-hover:text-blue group-hover:underline group-hover:decoration-blue/30 group-hover:underline-offset-4">
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && <p className="mt-3 break-words text-sm leading-6 text-muted">{post.excerpt}</p>}
        {featured
          ? <span aria-hidden="true" className="mt-4 block text-sm font-semibold text-blue">Read the guide →</span>
          : <time dateTime={post.publishedAt} className="mt-auto pt-4 text-xs text-muted">{date}</time>}
      </div>
    </article>
  )
}
