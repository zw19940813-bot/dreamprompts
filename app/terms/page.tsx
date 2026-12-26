import Link from 'next/link'
import { InfoPage } from '@/components/info-page'
import { pageMetadata } from '@/lib/site'

const title = 'Terms of Use'
export const metadata = { ...pageMetadata(title, 'Terms for using DreamPrompts guides, examples, and tools.', '/terms'), robots: { index: false, follow: true } }

export default function TermsPage() {
  return (
    <InfoPage title={title} path="/terms">
      <h2>Using the guides and tools</h2>
      <p>DreamPrompts provides educational guides and working templates for planning and prompting AI video. You may adapt copy-ready prompts for your own workflows. Review the terms of the model or service you use before uploading references, using its output, or publishing a result.</p>
      <h2>Reference materials and output</h2>
      <p>Use references you have permission to use. Check generated output for accuracy, safety, and suitability for your project before relying on it or sharing it. Model behavior and features can change between versions.</p>
      <h2>Third-party services</h2>
      <p>Links to model providers, GitHub Discussions, and other services lead to sites with their own terms and privacy practices.</p>
      <p>For questions about these terms, <Link href="/contact">contact DreamPrompts</Link>.</p>
    </InfoPage>
  )
}
