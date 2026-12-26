import Link from 'next/link'
import { Breadcrumbs } from '@/components/structured-data'
import { VideoPromptBuilder } from '@/components/video-prompt-builder'
import { pageMetadata } from '@/lib/site'

const title = 'AI Video Prompt Builder'
const path = '/tools/video-prompt-builder'
export const metadata = pageMetadata(title, 'Build a video prompt from subject, framing, camera movement, lighting, and timing. Copy the result as text or JSON.', path)

export default function VideoPromptBuilderPage() {
  return (
    <section className="container-shell py-10 md:py-14">
      <Breadcrumbs items={[{ name: 'Prompt Builder', path }]} />
      <h1 className="serif text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">Describe a shot and assemble a prompt you can copy as text or JSON. Choose a duration supported by the model interface you plan to use.</p>
      <VideoPromptBuilder />
      <p className="mt-6 text-sm text-muted">For multi-shot workflows and camera examples, <Link href="/posts" className="text-link">browse the video prompt guides</Link>.</p>
    </section>
  )
}
