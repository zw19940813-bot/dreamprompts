import { CopyButton } from './copy-button'

export function PromptCard({ title, promptText, tags = [], embedded = false, articleSlug, model }: {
  title: string; promptText: string; tags?: string[]; embedded?: boolean; articleSlug?: string; model?: string
}) {
  return (
    <section className={'prompt-code-block rounded-xl border border-[#0a241b]/15 bg-[#f4f7f4] font-sans ' + (embedded ? 'my-6' : 'flex h-full flex-col')}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="!m-0 text-sm font-bold text-ink">{title}</p>
          {tags?.length > 0 && <p className="!m-0 text-xs text-muted">{tags.join(' · ')}</p>}
        </div>
        <CopyButton text={promptText} model={model ?? tags?.[0]} articleSlug={articleSlug} compact />
      </div>
      <pre tabIndex={0} aria-label={title} className="focus-ring flex-1 rounded-b-xl border-t border-[#0a241b]/10 bg-white p-4 font-mono text-[13px] leading-6 text-ink sm:p-5"><code>{promptText}</code></pre>
    </section>
  )
}
