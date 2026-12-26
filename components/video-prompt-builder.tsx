'use client'

import { useState, type FormEvent } from 'react'
import { CopyButton } from './copy-button'
import { trackEvent } from '@/lib/analytics-events'

const models = ['Universal', 'Seedance 2.0', 'Kling', 'Google Veo', 'Runway', 'Sora']
const sizes = ['Wide shot', 'Medium shot', 'Close-up', 'Extreme close-up', 'Over-the-shoulder shot']
const moves = ['Locked-off camera', 'Slow dolly in', 'Slow dolly out', 'Side tracking shot', 'Pan left', 'Pan right', 'Slow orbit', 'Crane up', 'Handheld follow']
const fieldClass = 'focus-ring mt-1.5 min-h-11 w-full rounded-lg border border-[#0a241b]/20 bg-white px-3 py-2 text-base font-normal text-ink'

type Shot = {
  subject: string; setting: string; framing: string; cameraMovement: string;
  lighting: string; durationSeconds: number; model: string;
}

function promptFor(shot: Shot) {
  const subject = shot.subject.replace(/[.!?]+$/, '')
  const setting = shot.setting.replace(/[.!?]+$/, '')
  const light = shot.lighting.replace(/[.!?]+$/, '')
  const timing = shot.model === 'Seedance 2.0'
    ? '0–' + shot.durationSeconds + 's: ' : 'A continuous ' + shot.durationSeconds + '-second shot. '
  return timing + shot.framing + '. ' + subject + '. Setting: ' + setting + '. Camera: ' + shot.cameraMovement + '. Lighting: ' + light + '.'
}

export function VideoPromptBuilder() {
  const [shot, setShot] = useState<Shot | null>(null)
  const [format, setFormat] = useState<'text' | 'json'>('text')
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const read = (key: string) => String(data.get(key) ?? '').trim()
    const nextShot = {
      subject: read('subject'), setting: read('setting'), framing: read('framing'),
      cameraMovement: read('cameraMovement'), lighting: read('lighting'),
      durationSeconds: Number(data.get('durationSeconds')), model: read('model'),
    }

    if (!nextShot.subject || !nextShot.setting || !nextShot.lighting ||
      !Number.isInteger(nextShot.durationSeconds) || nextShot.durationSeconds < 1 || nextShot.durationSeconds > 60) {
      setError('Enter a subject, setting, lighting, and a duration from 1 to 60 seconds.')
      return
    }

    setError('')
    setShot(nextShot)
    trackEvent('tool_generate_prompt', { model: nextShot.model })
  }

  const prompt = shot ? promptFor(shot) : ''
  const output = shot && format === 'json' ? JSON.stringify({ ...shot, prompt }, null, 2) : prompt

  return (
    <div className="mt-7 grid min-w-0 gap-5 lg:grid-cols-2 lg:items-start">
      <form onSubmit={submit} className="grid min-w-0 gap-4 rounded-xl border border-[#0a241b]/15 bg-soft p-4 sm:grid-cols-2 sm:p-6">
        <label className="text-sm font-bold sm:col-span-2">Subject and action
          <input className={fieldClass} name="subject" required maxLength={300} placeholder="A cyclist carries a bike up the steps" />
        </label>
        <label className="text-sm font-bold sm:col-span-2">Setting
          <input className={fieldClass} name="setting" required maxLength={240} placeholder="A tiled subway entrance after rain" />
        </label>
        <label className="text-sm font-bold">Framing
          <select name="framing" className={fieldClass}>{sizes.map((size) => <option key={size}>{size}</option>)}</select>
        </label>
        <label className="text-sm font-bold">Camera movement
          <select name="cameraMovement" className={fieldClass}>{moves.map((move) => <option key={move}>{move}</option>)}</select>
        </label>
        <label className="text-sm font-bold sm:col-span-2">Lighting
          <input className={fieldClass} name="lighting" required maxLength={200} placeholder="Soft overcast light reflected in the wet pavement" />
        </label>
        <label className="text-sm font-bold">Duration in seconds
          <input type="number" name="durationSeconds" required min="1" max="60" defaultValue="6" className={fieldClass} />
        </label>
        <label className="text-sm font-bold">Target model
          <select name="model" className={fieldClass}>{models.map((model) => <option key={model}>{model}</option>)}</select>
        </label>
        <div className="sm:col-span-2">
          {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
          <button type="submit" className="button-primary">Generate prompt</button>
        </div>
      </form>

      <section className="min-w-0 rounded-xl border border-[#0a241b]/15">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
          <h2 className="serif text-2xl font-bold">Your prompt</h2>
          {shot && <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="prompt-output-format">Output format</label>
            <select id="prompt-output-format" className="focus-ring min-h-11 rounded-lg border border-[#0a241b]/20 bg-white px-2 text-sm" value={format} onChange={(event) => setFormat(event.target.value === 'json' ? 'json' : 'text')}>
              <option value="text">Text</option>
              <option value="json">JSON</option>
            </select>
            <CopyButton key={output} text={output} model={shot.model} label={format === 'json' ? 'Copy JSON' : 'Copy prompt'} event="tool_copy_prompt" compact />
          </div>}
        </div>
        <div aria-live="polite" className="prompt-code-block border-t border-[#0a241b]/10">
          {shot
            ? <pre tabIndex={0} aria-label="Generated video prompt" className="focus-ring p-4 font-mono text-sm leading-6 sm:p-5"><code>{output}</code></pre>
            : <p className="p-4 text-sm text-muted sm:p-5">Enter a shot description and select Generate prompt.</p>}
        </div>
      </section>
    </div>
  )
}
