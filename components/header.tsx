'use client'

import Link from 'next/link'
import { Menu, Search } from 'lucide-react'
import { useRef } from 'react'
import { Logo } from './logo'

const links = [
  { href: '/posts', label: 'Guides' },
  { href: '/tools/video-prompt-builder', label: 'Prompt Builder' },
  { href: '/about', label: 'About' },
]

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null)
  const closeMenu = () => { if (menu.current) menu.current.open = false }

  return (
    <header className="sticky top-0 z-50 border-b border-[#0a241b]/10 bg-white/95 backdrop-blur">
      <div className="container-shell flex h-16 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 whitespace-nowrap text-sm font-semibold md:flex">
          {links.map(({ href, label }) => <Link key={href} className="focus-ring hover:text-blue" href={href}>{label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
          <Link href="/search" onClick={closeMenu} className="focus-ring flex h-11 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold hover:bg-soft" aria-label="Search guides">
            <Search size={19} aria-hidden="true" /><span className="hidden md:inline">Search</span>
          </Link>
          <details ref={menu} className="mobile-menu md:hidden" onKeyDown={(event) => {
            if (event.key === 'Escape' && menu.current?.open) {
              closeMenu()
              menu.current.querySelector('summary')?.focus()
            }
          }}>
            <summary className="focus-ring grid h-11 w-11 cursor-pointer list-none place-items-center rounded-lg hover:bg-soft" aria-label="Menu"><Menu size={22} aria-hidden="true" /></summary>
            <nav aria-label="Main" className="absolute inset-x-0 top-full flex flex-col border-b border-black/10 bg-white px-4 py-3 shadow-md">
              {links.map(({ href, label }) => <Link key={href} href={href} onClick={closeMenu} className="focus-ring rounded-lg px-3 py-3 text-sm font-semibold hover:bg-soft">{label}</Link>)}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
