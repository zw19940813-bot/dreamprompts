import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LibraryExplorer } from '@/components/library-explorer'
import { Pagination } from '@/components/pagination'
import { pageNumber } from '@/lib/pagination'
import { getPrompts } from '@/lib/sanity'
import { pageMetadata } from '@/lib/site'

const pageSize = 20

export const metadata = {
  ...pageMetadata('Prompt Library', 'Browse the DreamPrompts collection of reusable AI prompts.', '/library'),
  robots: { index: false, follow: true },
}

export default async function LibraryPage({ searchParams }: { searchParams: { page?: string | string[] } }) {
  const page = pageNumber(searchParams.page)
  if (!page) notFound()

  const prompts = await getPrompts()
  const totalPages = Math.max(1, Math.ceil(prompts.length / pageSize))
  if (page > totalPages) notFound()

  return (
    <section className="container-shell py-12 md:py-20">
      <h1 className="serif text-4xl font-bold md:text-5xl">Prompt Library</h1>
      {prompts.length ? (
        <div className="mt-8">
          <LibraryExplorer key={page} prompts={prompts.slice((page - 1) * pageSize, page * pageSize)} />
          <Pagination path="/library" page={page} totalPages={totalPages} />
        </div>
      ) : (
        <p className="mt-5 text-muted">Browse the <Link className="text-blue underline" href="/posts">video prompt guides</Link> for copy-ready examples.</p>
      )}
    </section>
  )
}
