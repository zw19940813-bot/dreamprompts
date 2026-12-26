import Link from 'next/link'
import { InfoPage } from '@/components/info-page'
import { pageMetadata } from '@/lib/site'

const title = 'About DreamPrompts'
export const metadata = pageMetadata(title, 'An independent publication about AI video prompts, cinematic shot design, and repeatable creative workflows.', '/about')

export default function AboutPage() {
  return (
    <InfoPage title={title} path="/about">
      <p>DreamPrompts is an independent publication for people who use AI to plan, visualize, and direct scenes. We focus on the details that are easy to overlook in a video prompt, such as the starting frame, the direction of an actor’s movement, the position of the light, and what needs to stay consistent when the camera cuts.</p>
      <h2>From a concept to a shot</h2>
      <p>A workable prompt starts with a decision you can picture. A medium shot from the doorway calls for different information than a close-up that follows a hand across a desk. Our <Link href="/posts">workflow guides</Link> break those decisions into subject, action, framing, movement, lighting, and timing. Use the pieces you need to describe the shot, then compare the render with what you intended.</p>
      <h2>Build a sequence</h2>
      <p>Each shot in a sequence has a job. A wide frame can establish location, a tracking shot can follow a change in movement, and a close-up can reveal a detail that changes the meaning of the scene. Start with the storyboard guide to plan the sequence, then use the camera movement reference and scene consistency workflow to carry the right details from one shot to the next. The reverse prompting guide offers a way to break down reference footage into an editable shot list.</p>
      <h2>How we publish</h2>
      <p>Guides may include a prompt template, a worked example, or recorded test results. Our <Link href="/editorial-policy">editorial policy</Link> explains how to distinguish those formats and what we document when an example comes from a model run. Model behavior can vary with the interface, version, and generation settings. Keep those details alongside prompts you want to reproduce.</p>
      <h2>Who writes the guides</h2>
      <p>Guides signed DreamPrompts Editorial are published under the site’s editorial name. DreamPrompts.net operates independently of the AI tools and vendors covered in our guides. To suggest a correction or share a reproducible example, visit the <Link href="/contact">contact page</Link>.</p>
      <p id="privacy" className="scroll-mt-24">Read the dedicated <Link href="/privacy">Privacy Policy</Link> for information about analytics, comments, and email.</p>
    </InfoPage>
  )
}
