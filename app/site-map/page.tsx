import Link from 'next/link'
import { InfoPage } from '@/components/info-page'
import { getPosts } from '@/lib/sanity'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata('Site Map', 'Find published DreamPrompts guides, tools, and site information.', '/site-map')

export default async function SiteMapPage() {
  const posts = await getPosts()
  return (
    <InfoPage title="Site Map" path="/site-map">
      <h2>Guides</h2>
      <ul>{posts.map((post) => <li key={post._id}><Link href={'/posts/' + post.slug}>{post.title}</Link></li>)}</ul>
      <h2>Tools and site information</h2>
      <ul>
        <li><Link href="/tools/video-prompt-builder">Video Prompt Builder</Link></li>
        <li><Link href="/about">About DreamPrompts</Link></li>
        <li><Link href="/editorial-policy">Editorial Policy</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        <li><Link href="/privacy">Privacy Policy</Link></li>
        <li><Link href="/terms">Terms of Use</Link></li>
        <li><Link href="/sitemap.xml">XML Sitemap</Link></li>
      </ul>
    </InfoPage>
  )
}
