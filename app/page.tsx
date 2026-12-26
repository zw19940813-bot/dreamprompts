import Link from 'next/link'
import { ArrowRight, Building2, Clapperboard, Focus, Layers3, ScanLine, Video } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { PromptCard } from '@/components/prompt-card'
import { SearchForm } from '@/components/search-form'
import { StructuredData } from '@/components/structured-data'
import { guideTopics } from '@/lib/guide-topics'
import { getPosts } from '@/lib/sanity'
import { absoluteUrl, organization, pageMetadata, siteDescription, siteName, siteTitle } from '@/lib/site'

export const metadata = { ...pageMetadata(siteTitle, siteDescription, '/'), title: { absolute: siteTitle } }

const topicIcons = [ScanLine, Clapperboard, Video, Focus, Layers3, Building2]
const snippets = [
  { title: 'Slow dolly-in', tags: ['Camera movement'], promptText: 'Medium shot of [subject] in [setting]. The camera dollies slowly forward from waist-up framing to a close-up. [Subject] holds position as background elements shift in parallax. Soft side light, a single continuous shot.' },
  { title: 'Three-shot storyboard', tags: ['Timeline'], promptText: '0–3 s: Wide shot establishes [setting] and shows [subject] entering. 3–6 s: Medium tracking shot follows [subject] as they [action]. 6–9 s: A close-up reveals [key detail]. Preserve the same wardrobe, light direction, and screen direction across cuts.' },
  { title: 'Reference shot breakdown', tags: ['Reverse prompting'], promptText: 'Split the reference clip at each cut. For every shot, record the timestamps, subject action, framing, camera movement, lighting, and audible layers. Flag visible details that are uncertain. Return an overview and an ordered list of shots.' },
]

export default async function HomePage() {
  const posts = await getPosts()
  const featured = posts.find((post) => post.slug === 'video-reverse-prompt') ?? posts[0]
  const latest = posts.filter((post) => post.slug !== featured?.slug).slice(0, 6)
  const publishedSlugs = new Set(posts.map((post) => post.slug))
  const topics = guideTopics.map((topic, index) => ({ ...topic, Icon: topicIcons[index] })).filter((topic) => publishedSlugs.has(topic.slug))

  return <>
    <StructuredData data={{
      '@graph': [
        organization(),
        { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: siteName, url: absoluteUrl('/'), description: siteDescription, publisher: { '@id': absoluteUrl('/#organization') } },
      ],
    }} />

    <section className="border-b border-[#0a241b]/10 bg-[#edf3ee]">
      <div className="container-shell py-12 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="serif text-balance text-[clamp(2.5rem,6.1vw,5.35rem)] font-bold leading-[1.02] tracking-[-.05em] text-[#0a241b]">
            AI video prompts for<br className="hidden sm:block" /> cinematic workflows
          </h1>
          <p className="mx-auto mt-4 max-w-[36rem] text-balance text-base leading-7 text-muted md:mt-6 md:text-lg">
            Plan storyboards, direct camera moves, and turn reference footage into reusable shot prompts.
          </p>
          <div className="mx-auto mt-7 max-w-xl text-left">
            <SearchForm />
          </div>
          {topics.length > 0 && <div className="mt-5 flex flex-wrap justify-center gap-2">
            {topics.slice(0, 4).map(({ slug, name }) => (
              <Link key={slug} href={'/posts/' + slug} className="focus-ring rounded-full border border-[#174735]/20 px-3 py-1.5 text-xs font-semibold text-[#174735] hover:bg-white">{name}</Link>
            ))}
          </div>}
        </div>
      </div>
    </section>

    <div className="container-shell space-y-12 py-10 md:space-y-16 md:py-14">
      {featured && <section aria-labelledby="featured-guide">
        <h2 id="featured-guide" className="serif mb-4 text-2xl font-bold md:text-3xl">Featured workflow</h2>
        <PostCard post={featured} featured />
      </section>}

      {topics.length > 0 && <section aria-labelledby="browse-topics">
        <h2 id="browse-topics" className="serif mb-4 text-2xl font-bold md:text-3xl">Browse by technique</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ slug, name, summary, Icon }) => (
            <Link key={slug} href={'/posts/' + slug} className="focus-ring group flex min-w-0 items-start gap-3 rounded-xl border border-[#0a241b]/15 p-4 transition hover:border-[#246347]/55 hover:bg-soft">
              <Icon size={20} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
              <div><span className="text-sm font-bold group-hover:underline">{name}</span><p className="mt-1 text-sm leading-5 text-muted">{summary}</p></div>
            </Link>
          ))}
        </div>
      </section>}

      {latest.length > 0 && <section aria-labelledby="latest-guides">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="latest-guides" className="serif text-2xl font-bold md:text-3xl">Latest prompt guides</h2>
          <Link href="/posts" className="text-link text-sm">Explore all guides</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">{latest.map((post) => <PostCard key={post._id} post={post} />)}</div>
      </section>}

      <section aria-labelledby="prompt-snippets">
        <h2 id="prompt-snippets" className="serif mb-4 text-2xl font-bold md:text-3xl">Copy-ready video prompts</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {snippets.map((snippet) => <PromptCard key={snippet.title} {...snippet} />)}
        </div>
      </section>

      <section className="rounded-2xl bg-[#0a241b] px-6 py-8 text-[#f1f7f1] sm:px-10 sm:py-10">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="serif text-2xl font-bold md:text-3xl">How we evaluate a prompt</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d8e8dd]">Start with a clear shot and change one instruction at a time. Check whether the framing, motion, and continuity match the brief. When a guide includes a test, look for the version, inputs, and settings alongside the result.</p>
          </div>
          <Link href="/editorial-policy" className="button-secondary w-fit">Editorial policy <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  </>
}
