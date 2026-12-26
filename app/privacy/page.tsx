import Link from 'next/link'
import { InfoPage } from '@/components/info-page'
import { pageMetadata } from '@/lib/site'

const title = 'Privacy Policy'
export const metadata = { ...pageMetadata(title, 'How DreamPrompts uses site analytics, comments, and correspondence.', '/privacy'), robots: { index: false, follow: true } }

export default function PrivacyPage() {
  return (
    <InfoPage title={title} path="/privacy">
      <p>This page explains how DreamPrompts handles information associated with visits, optional comments, and messages you send us.</p>
      <h2>Site analytics</h2>
      <p>DreamPrompts uses Google Analytics to measure visits and interactions such as prompt copies and guide navigation. Google Analytics can use cookies and collect information about visits, browsers, devices, and approximate location. Read <a href="https://support.google.com/analytics/answer/11593727?hl=en">Google’s explanation of Analytics data collection</a> and <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
      <h2>Prompt Builder</h2>
      <p>The Prompt Builder assembles your entries in your browser. The site’s builder events include the selected model and omit the text you enter.</p>
      <h2>Comments and advertisements</h2>
      <p>When comments are enabled, Giscus displays GitHub Discussions and uses GitHub for sign-in. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>. If advertising is enabled, advertising providers such as Google may use cookies to serve and measure ads.</p>
      <h2>Email correspondence</h2>
      <p>We use email correspondence to respond to your message. Visit the <Link href="/contact">contact page</Link> to ask a privacy question or request deletion of your correspondence.</p>
    </InfoPage>
  )
}
