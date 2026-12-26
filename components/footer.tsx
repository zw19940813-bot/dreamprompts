import Link from 'next/link'
import { Logo } from './logo'
import { contactEmail } from '@/lib/site'

const groups = [
  { title: 'Explore', links: [['/posts', 'Workflow Guides'], ['/search', 'Search Guides'], ['/tools/video-prompt-builder', 'Video Prompt Builder'], ['/site-map', 'Site Map']] },
  { title: 'Publication', links: [['/about', 'About'], ['/editorial-policy', 'Editorial Policy'], ['/rss.xml', 'RSS Feed']] },
  { title: 'Site information', links: [['/contact', 'Contact'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Use']] },
]

export function Footer() {
  return (
    <footer className="border-t border-[#0a241b]/10 bg-[#f4f7f4]">
      <div className="container-shell grid grid-cols-2 gap-x-5 gap-y-9 py-12 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8 md:py-14">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">AI video prompt engineering, shot design, and practical workflows for creators.</p>
          <a href={'mailto:' + contactEmail} className="text-link mt-3 inline-block text-sm">{contactEmail}</a>
        </div>
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 text-sm font-bold text-ink">{title}</p>
            <ul className="space-y-2.5 text-sm text-muted">
              {links.map(([href, label]) => <li key={href}><Link className="focus-ring hover:text-blue hover:underline" href={href}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-shell border-t border-[#0a241b]/10 py-5 text-xs text-muted">© {new Date().getFullYear()} DreamPrompts</div>
    </footer>
  )
}
