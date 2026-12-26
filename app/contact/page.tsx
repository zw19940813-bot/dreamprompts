import { InfoPage } from '@/components/info-page'
import { contactEmail, pageMetadata } from '@/lib/site'

const title = 'Contact DreamPrompts'
export const metadata = pageMetadata(title, 'Send editorial feedback, corrections, or privacy questions to DreamPrompts.', '/contact')

export default function ContactPage() {
  return (
    <InfoPage title={title} path="/contact">
      <p>Email <a href={'mailto:' + contactEmail}>{contactEmail}</a> for editorial feedback, corrections, or privacy inquiries.</p>
      <h2>Report a guide issue</h2>
      <p>Include the guide URL and the section or prompt involved. For a model-specific issue, include the model and version, relevant settings, and what happened when you tried the prompt.</p>
      <h2>Share a workflow</h2>
      <p>Describe the shot or sequence you were trying to create and which details you changed to get the result. Please share only examples and reference materials you have permission to distribute.</p>
    </InfoPage>
  )
}
