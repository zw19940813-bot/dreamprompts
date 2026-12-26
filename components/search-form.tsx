import { Search } from 'lucide-react'

export function SearchForm({ query = '' }: { query?: string }) {
  return (
    <form action="/search" role="search" className="flex items-center gap-2 rounded-xl border border-[#0a241b]/20 bg-white p-1.5 pl-3.5 shadow-sm">
      <Search aria-hidden="true" size={18} className="shrink-0 text-blue" />
      <label className="sr-only" htmlFor="guide-search">Search video prompt guides</label>
      <input id="guide-search" type="search" name="q" defaultValue={query} maxLength={100} placeholder="Camera moves, Seedance, storyboards…" className="focus-ring min-w-0 flex-1 rounded px-1.5 py-2 text-sm text-ink placeholder:text-muted" />
      <button type="submit" className="button-primary shrink-0">Search</button>
    </form>
  )
}
