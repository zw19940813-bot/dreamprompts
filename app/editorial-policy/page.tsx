import Link from 'next/link'
import { InfoPage } from '@/components/info-page'
import { pageMetadata } from '@/lib/site'

const title = 'Editorial Policy'
export const metadata = pageMetadata(title, 'How DreamPrompts labels prompt examples, documents AI video tests, and handles corrections.', '/editorial-policy')

export default function EditorialPolicyPage() {
  return (
    <InfoPage title={title} path="/editorial-policy">
      <p>Our guides explain how to describe a shot, what to look for in the result, and how to revise the instructions when the result differs from the brief.</p>
      <h2>Examples and model tests</h2>
      <p>A template gives you wording to adapt. A worked example demonstrates how that wording fits a scenario. For a published model test, the guide should identify the model and version, the date, the input prompt and reference material, and the settings visible at the time of testing. When we compare variations, we aim to change one instruction or setting and describe what changed in the output.</p>
      <h2>What we check</h2>
      <ol>
        <li>Check whether the framing and camera movement match the instruction.</li>
        <li>Compare the subject, wardrobe, environment, and light across cuts.</li>
        <li>Review continuity, timing, and unwanted changes introduced by the model.</li>
        <li>Record enough of the prompt and settings for a reader to repeat the test.</li>
      </ol>
      <h2>Corrections and updates</h2>
      <p>Use the <Link href="/contact">contact page</Link> to send a guide URL, the passage or prompt involved, and details that can help reproduce the issue. We prioritize corrections that change the workflow or the interpretation of a result.</p>
    </InfoPage>
  )
}
