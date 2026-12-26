import Image from 'next/image'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { imageAlt, isFilename } from '@/lib/article-images'
import { urlFor } from '@/lib/sanity'
import type { ContentBlock, Post } from '@/lib/types'
import { AdSlot } from './ad-slot'
import { PromptCard } from './prompt-card'

function TableCell({ text }: { text: string }) {
  return <>{text.split(/(\x60[^\x60]+\x60)/g).map((part, index) => part.startsWith(String.fromCharCode(96))
    ? <code key={index} className="font-mono text-xs">{part.slice(1, -1)}</code>
    : part)}</>
}

export function ArticleBody({ blocks, post }: { blocks: ContentBlock[]; post: Post }) {
  const defaultModel = post.slug.startsWith('seedance-2-') ? 'Seedance 2.0' : undefined
  const anchors = new Map(blocks.map(({ _key, anchor }) => [_key, anchor]))
  const components: PortableTextComponents = {
    block: {
      h2: ({ children, value }) => <h2 id={anchors.get(value._key ?? '')}>{children}</h2>,
      h3: ({ children, value }) => <h3 id={anchors.get(value._key ?? '')}>{children}</h3>,
      h4: ({ children, value }) => <h4 id={anchors.get(value._key ?? '')}>{children}</h4>,
      h5: ({ children, value }) => <h5 id={anchors.get(value._key ?? '')}>{children}</h5>,
      h6: ({ children, value }) => <h6 id={anchors.get(value._key ?? '')}>{children}</h6>,
    },
    types: {
      articleTable: ({ value }) => {
        const { headers, rows } = value.table as NonNullable<ContentBlock['table']>
        return <div tabIndex={0} role="region" aria-label="Prompt reference table" className="focus-ring my-6 max-w-full overflow-x-auto rounded-xl border border-[#0a241b]/15">
          <table className="w-full min-w-[28rem] text-left font-sans text-sm leading-6">
            <thead className="bg-soft">
              <tr>{headers.map((header, column) => <th scope="col" key={column} className="px-4 py-3"><TableCell text={header} /></th>)}</tr>
            </thead>
            <tbody className="divide-y divide-[#0a241b]/10">
              {rows.map((row, index) => <tr key={index}>
                {row.map((cell, column) => <td key={column} className="px-4 py-2.5 align-top"><TableCell text={cell} /></td>)}
              </tr>)}
            </tbody>
          </table>
        </div>
      },
      image: ({ value }) => {
        const dimensions = value.asset?._ref?.match(/-(\d+)x(\d+)-[^-]+$/)
        if (!dimensions) return null
        const caption = value.caption?.trim()
        return (
          <figure className="my-8">
            <Image
              src={urlFor(value).width(Math.min(1600, Number(dimensions[1]))).url()}
              width={Number(dimensions[1])}
              height={Number(dimensions[2])}
              sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 40px), 740px"
              alt={imageAlt(value.alt, caption && !isFilename(caption) ? caption : '')}
              className="h-auto w-full rounded-xl"
            />
            {caption && !isFilename(caption) && <figcaption className="mt-2 text-center font-sans text-xs text-muted">{caption}</figcaption>}
          </figure>
        )
      },
      promptCard: ({ value }) => <PromptCard title={value.title} promptText={value.promptText} tags={value.tags ?? []} model={value.model ?? defaultModel} articleSlug={post.slug} embedded />,
      promptBlock: ({ value }) => <div>
        <PromptCard title={value.label} promptText={value.promptText} tags={[value.format, value.model].filter(Boolean)} model={value.model ?? defaultModel} articleSlug={post.slug} embedded />
        {value.variables?.length > 0 && <dl className="space-y-2 font-sans text-sm">
          {value.variables.map((variable: { _key: string; name: string; description: string }) => (
            <div key={variable._key}><dt className="font-bold">{variable.name}</dt><dd>{variable.description}</dd></div>
          ))}
        </dl>}
      </div>,
      code: ({ value }) => value.code ? <PromptCard title={value.label || (value.language === 'json' ? 'JSON example' : 'Prompt template')} promptText={value.code} articleSlug={post.slug} model={defaultModel ?? 'universal'} embedded /> : null,
    },
  }

  if (!blocks.length) return <div className="prose-dp"><p>{post.excerpt}</p></div>

  const middle = blocks.findIndex((block, index) => index >= blocks.length / 2 && block.style === 'h2')
  return (
    <div className="prose-dp">
      <PortableText value={middle > 0 ? blocks.slice(0, middle) : blocks} components={components} />
      {middle > 0 && <>
        <AdSlot format="rectangle" label="In-article advertisement" />
        <PortableText value={blocks.slice(middle)} components={components} />
      </>}
    </div>
  )
}
