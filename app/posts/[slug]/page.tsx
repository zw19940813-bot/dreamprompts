import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleBody } from '@/components/article-body'
import { ArticleNavigation } from '@/components/article-navigation'
import { GiscusComments } from '@/components/giscus-comments'
import { PostCard } from '@/components/post-card'
import { ShareButtons } from '@/components/share-buttons'
import { Breadcrumbs, StructuredData } from '@/components/structured-data'
import { prepareArticle } from '@/lib/article-content'
import { coverAlt } from '@/lib/article-images'
import { relatedGuides } from '@/lib/guide-topics'
import { getPost, getPosts } from '@/lib/sanity'
import { absoluteUrl, organization, siteName } from '@/lib/site'

type Props = { params: { slug: string } }
const formatDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) return {}
  const description = post.excerpt || 'Read ' + post.title + ' on DreamPrompts.'
  const url = absoluteUrl('/posts/' + post.slug)
  const image = post.mainImage || absoluteUrl('/share-card.png')

  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
    openGraph: {
      type: 'article', title: post.title, description, url, siteName, locale: 'en_US',
      publishedTime: post.publishedAt, modifiedTime: post.updatedAt, authors: [post.author],
      images: [{ url: image, alt: post.mainImage ? coverAlt(post) : siteName, width: post.imageWidth, height: post.imageHeight }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description, images: [image] },
  }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const path = '/posts/' + post.slug
  const url = absoluteUrl(path)
  const related = relatedGuides(post, await getPosts())
  const { blocks, headings, faq, showStructuredFaq } = prepareArticle(post)
  const editorial = /^(DreamPrompts|DreamPrompts Editorial)$/i.test(post.author.trim())
  const author = editorial ? organization() : { '@type': 'Person', name: post.author }
  const updated = post.updatedAt && post.updatedAt.slice(0, 10) > post.publishedAt.slice(0, 10) ? post.updatedAt : undefined
  const toc = showStructuredFaq ? [...headings, { id: 'article-faq', label: 'Frequently Asked Questions', level: 2 }] : headings

  return <>
    <StructuredData data={{
      '@type': 'TechArticle', headline: post.title, description: post.excerpt,
      image: post.mainImage ? [post.mainImage] : undefined,
      datePublished: post.publishedAt, dateModified: post.updatedAt ?? post.publishedAt,
      author, publisher: organization(), mainEntityOfPage: url,
    }} />
    {faq.length > 0 && <StructuredData data={{
      '@type': 'FAQPage',
      mainEntity: faq.map(({ question, answer }) => ({
        '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    }} />}

    <article>
      <header className="container-shell pb-7 pt-8 md:pb-9 md:pt-12">
        <Breadcrumbs items={[{ name: 'Guides', path: '/posts' }, { name: post.title, path }]} />
        <div className="max-w-[56rem]">
          {post.categories?.[0] && <p className="eyebrow text-blue">{post.categories[0].title}</p>}
          <h1 className="serif mt-3 break-words text-[clamp(2.15rem,5.6vw,4.35rem)] font-bold leading-[1.04] tracking-[-.04em]">{post.title}</h1>
          {post.excerpt && <p className="mt-4 max-w-3xl text-base leading-7 text-muted md:text-lg">{post.excerpt}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <span className="font-semibold text-ink">By {editorial ? <Link className="hover:underline" href="/about">{post.author}</Link> : post.author}</span>
            <span>{updated ? 'Updated ' : ''}<time dateTime={updated ?? post.publishedAt}>{formatDate.format(new Date(updated ?? post.publishedAt))}</time></span>
            {post.readingTime > 0 && <span>{post.readingTime} min read</span>}
          </div>
        </div>
      </header>
      {post.mainImage && <div className="container-shell">
        <div className="relative overflow-hidden rounded-xl bg-soft" style={{ aspectRatio: post.imageWidth && post.imageHeight ? post.imageWidth + ' / ' + post.imageHeight : '16 / 9' }}>
          <Image src={post.mainImage} alt={coverAlt(post)} fill priority sizes="(max-width: 1220px) 100vw, 1180px" className="object-cover" />
        </div>
      </div>}
      <div className="container-shell min-w-0 py-8 lg:grid lg:grid-cols-[minmax(0,740px)_minmax(0,280px)] lg:items-start lg:justify-between lg:gap-12 lg:py-10 lg:[grid-template-areas:'body_toc']">
        <ArticleNavigation headings={toc} slug={post.slug} />
        <div className="min-w-0 lg:[grid-area:body]">
          <div id="article-content" className="min-w-0">
            <ArticleBody blocks={blocks} post={post} />
            {showStructuredFaq && <section className="prose-dp">
              <h2 id="article-faq">Frequently Asked Questions</h2>
              {faq.map(({ question, answer }) => <div key={question}><h3>{question}</h3><p className="whitespace-pre-line">{answer}</p></div>)}
            </section>}
          </div>
          <div className="mt-8 border-t border-[#0a241b]/15 pt-5"><ShareButtons title={post.title} url={url} /></div>
          {editorial && <section className="mt-7 rounded-xl bg-soft p-5">
            <h2 className="serif text-xl font-bold">DreamPrompts Editorial</h2>
            <p className="mt-2 text-sm leading-6 text-muted">DreamPrompts publishes practical guides for AI video prompting, shot design, and creative workflows.</p>
            <Link className="text-link mt-3 inline-block text-sm" href="/editorial-policy">Read our editorial policy</Link>
          </section>}
          <GiscusComments />
        </div>
      </div>
    </article>

    <section className="border-t border-[#0a241b]/10 bg-soft">
      <div className="container-shell py-10 md:py-14">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="serif text-3xl font-bold">Related workflows</h2>
          <Link href="/posts" className="text-link text-sm">See all guides</Link>
        </div>
        {related.length > 0 && <div className="grid gap-5 md:grid-cols-3">{related.map((item) => <PostCard key={item._id} post={item} />)}</div>}
      </div>
    </section>
  </>
}
