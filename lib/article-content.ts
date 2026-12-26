import type { ContentBlock, FaqItem, Post } from './types'

const markdownHeading = /^ {0,3}(#{1,6})[ \t]+/
const faqHeading = /^(?:\d+\.\s*)?(?:seo faq|faq|frequently asked questions)$/i
const editorialNote = /^(?:This version is written in English and designed for Google SEO readability\.|This guide converts the original workflow into a clean English system for Google SEO\b)/i
const anchorSeparator = new RegExp('[^\\p{L}\\p{N}]+', 'gu')

const plainText = (block: ContentBlock) => block.children?.map((span) => span.text).join('') ?? ''
const isHeading = (block: ContentBlock) => block._type === 'block' && /^h[2-6]$/.test(block.style ?? '')

function fencedCode(blocks: ContentBlock[], start: number, allowLegacyEnd: boolean) {
  const first = blocks[start]
  if (first._type !== 'block' || first.listItem || isHeading(first)) return null
  const opening = plainText(first).match(/^ {0,3}(`{3,}|~{3,})[ \t]*([\w+-]*)[ \t]*\r?\n/)
  if (!opening) return null

  const fence = opening[1]
  const closing = new RegExp('^ {0,3}' + fence[0] + '{' + fence.length + ',}[ \\t]*$')
  const parts: string[] = []
  for (let index = start; index < blocks.length; index++) {
    const block = blocks[index]
    if (block._type !== 'block' || isHeading(block)) {
      if (allowLegacyEnd && index > start) return { text: parts.join('\n\n'), language: opening[2], end: index }
      return null
    }
    const text = index === start ? plainText(block).slice(opening[0].length) : plainText(block)
    const lines = text.split(/\r?\n/)
    const closeAt = lines.findIndex((line) => closing.test(line))
    if (closeAt >= 0) {
      if (lines.slice(closeAt + 1).some((line) => line.trim())) return null
      parts.push(lines.slice(0, closeAt).join('\n'))
      return { text: parts.filter(Boolean).join('\n\n'), language: opening[2], end: index + 1 }
    }
    parts.push(text)
  }

  return null
}

function withHeading(block: ContentBlock, title: string, style: string, prefix: string) {
  if (title !== plainText(block).slice(prefix.length).trim()) {
    const first = block.children?.[0]
    return { ...block, style, children: first ? [{ ...first, text: title }] : [] }
  }
  let remaining = prefix.length
  const children = block.children?.map((span) => {
    const text = span.text.slice(remaining)
    remaining = Math.max(0, remaining - span.text.length)
    return { ...span, text }
  })
  return { ...block, style, children }
}

function legacyFaq(blocks: ContentBlock[]): FaqItem[] {
  const start = blocks.findIndex((block) => block.style === 'h2' && faqHeading.test(plainText(block).trim()))
  if (start < 0) return []
  const questions: FaqItem[] = []

  for (const block of blocks.slice(start + 1)) {
    if (block.style === 'h2') break
    if (block.style === 'h3') {
      questions.push({ question: plainText(block).trim(), answer: '' })
    } else if (block._type === 'block' && questions.length) {
      const current = questions[questions.length - 1]
      current.answer = [current.answer, plainText(block).trim()].filter(Boolean).join('\n')
    }
  }

  return questions.filter(({ question, answer }) => question && answer)
}

function legacyTable(text: string) {
  const lines = text.trim().split(/\r?\n/)
  if (lines.length < 3 || !lines.every((line) => /^\|.*\|$/.test(line))) return null

  const [headers, divider, ...rows] = lines.map((line) => line.slice(1, -1).split('|').map((cell) => cell.trim()))
  if (!divider.every((cell) => /^:?-{3,}:?$/.test(cell))) return null
  if (headers.length < 2 || rows.some((row) => row.length !== headers.length)) return null
  return { headers, rows }
}

export function prepareArticle(post: Post) {
  const source = post.body ?? []
  const blocks: ContentBlock[] = []
  const headings: { id: string; label: string; level: number }[] = []
  const usedIds = new Set<string>(['article-faq'])

  for (let index = 0; index < source.length;) {
    const block = source[index]
    const raw = plainText(block)
    const trimmed = raw.trim()
    const isLegacyStoryboard = post.slug === 'four-panel-storyboard-prompt' && block._key === 'ce59267de843'
    const fence = fencedCode(source, index, isLegacyStoryboard)
    index = fence?.end ?? index + 1

    if (fence) {
      blocks.push({ _type: 'code', _key: block._key, code: fence.text, language: fence.language })
      continue
    }
    if (post.slug === 'cinematic-ai-video-prompt-expert' && block._type === 'block' &&
      (block._key === 'd8ab865615ed' || /^ROLE: CINEMATIC AI VIDEO PROMPT ENGINEER/.test(raw))) {
      blocks.push({ _type: 'code', _key: block._key, code: raw, label: 'System prompt', language: 'text' })
      continue
    }
    if (block._type === 'block' && editorialNote.test(trimmed)) continue

    if (block._type === 'block' && !block.listItem && trimmed.startsWith('|')) {
      const table = legacyTable(trimmed)
      if (table) {
        blocks.push({ _type: 'articleTable', _key: block._key, table })
        continue
      }
    }

    const marker = raw.match(markdownHeading)
    if (block._type === 'block' && !block.listItem && (isHeading(block) || marker)) {
      const content = raw.slice(marker?.[0].length ?? 0).trim()
      if (!content || (!blocks.length && content.toLowerCase() === post.title.toLowerCase())) continue
      const isFaq = faqHeading.test(content)
      const title = isFaq ? 'Frequently Asked Questions' : content.replace(/^SEO-Friendly Summary$/i, 'Workflow Summary').replace(/^(\d+\.\s*)SEO-Friendly Title Ideas$/i, '$1 Video Title Ideas')
      const level = isFaq ? 2 : isHeading(block) ? Number(block.style?.[1]) : Math.max(2, marker?.[1].length ?? 2)
      const base = title.toLowerCase().normalize('NFKD').replace(anchorSeparator, '-').replace(/^-+|-+$/g, '') || 'section'
      let id = base
      for (let suffix = 2; usedIds.has(id); suffix++) id = base + '-' + suffix
      usedIds.add(id)
      headings.push({ id, label: title, level })
      blocks.push({ ...withHeading(block, title, 'h' + level, marker?.[0] ?? ''), anchor: id })
      continue
    }

    blocks.push(block)
  }

  const faq = (post.faq ?? []).filter((item) => item.question?.trim() && item.answer?.trim())
  const hasLegacyFaq = blocks.some((block) => block.style === 'h2' && faqHeading.test(plainText(block).trim()))
  return { blocks, headings, faq: hasLegacyFaq ? legacyFaq(blocks) : faq, showStructuredFaq: !hasLegacyFaq && !!faq.length }
}
