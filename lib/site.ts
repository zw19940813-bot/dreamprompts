import type { Metadata } from 'next'

export const siteName = 'DreamPrompts'
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://dreamprompts.net').origin
export const contactEmail = 'hello@dreamprompts.net'
export const siteTitle = 'AI Video Prompt Engineering & Storyboards | DreamPrompts'
export const siteDescription = 'Practical AI video prompt guides, copy-ready storyboard templates, cinematic camera moves, and workflows for reverse-engineering a shot.'

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = absoluteUrl(path)
  const image = absoluteUrl('/share-card.png')
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', title, description, url, siteName, locale: 'en_US',
      images: [{ url: image, width: 1200, height: 630, alt: 'DreamPrompts AI video prompt engineering' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export function organization() {
  return {
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: siteName,
    url: absoluteUrl('/'),
    logo: { '@type': 'ImageObject', url: absoluteUrl('/brand-mark.png'), width: 256, height: 256 },
    contactPoint: { '@type': 'ContactPoint', email: contactEmail, contactType: 'editorial inquiries' },
  }
}
