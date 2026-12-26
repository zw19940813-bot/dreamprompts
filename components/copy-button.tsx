'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { trackEvent } from '@/lib/analytics-events'

export function CopyButton({
  text, compact = false, model = 'universal', articleSlug, label = 'Copy prompt', event = 'copy_prompt',
}: {
  text: string; compact?: boolean; model?: string; articleSlug?: string; label?: string; event?: string
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timeout = window.setTimeout(() => setStatus('idle'), 2300)
    return () => window.clearTimeout(timeout)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
      trackEvent(event, { model, ...(articleSlug ? { article_slug: articleSlug } : {}) })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="min-w-0 shrink-0">
      <button type="button" onClick={copy} className={'button-primary whitespace-nowrap ' + (compact ? 'text-xs' : 'text-sm')}>
        {status === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        {status === 'copied' ? 'Copied' : label}
      </button>
      <span aria-live="polite" className="sr-only">
        {status === 'error' ? 'Clipboard unavailable. Select and copy the text instead.' : status === 'copied' ? 'Copied to clipboard.' : ''}
      </span>
      {status === 'error' && <span className="mt-1 block max-w-36 text-xs text-red-700">Select the text to copy.</span>}
    </div>
  )
}
