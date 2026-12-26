import Link from 'next/link'
import { pagePath } from '@/lib/pagination'

export function Pagination({ path, page, totalPages }: { path: string; page: number; totalPages: number }) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-4">
      {page > 1 && <Link className="button-secondary" href={pagePath(path, page - 1)}>Previous page</Link>}
      <span className="text-sm text-muted">Page {page} of {totalPages}</span>
      {page < totalPages && <Link className="button-primary" href={pagePath(path, page + 1)}>Next page</Link>}
    </nav>
  )
}
