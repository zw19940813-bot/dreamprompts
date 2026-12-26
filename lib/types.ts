export type Category = { title: string; slug: string; description?: string }

export type Prompt = {
  _id: string
  title: string
  promptText: string
  tags: string[]
}

export type FaqItem = { question: string; answer: string }

export type ContentBlock = {
  _type: string
  _key: string
  style?: string
  children?: { _type: string; _key: string; text: string; marks?: string[] }[]
  listItem?: string
  anchor?: string
  code?: string
  language?: string
  label?: string
  model?: string
  table?: { headers: string[]; rows: string[][] }
}

export type Post = {
  _id: string
  title: string
  slug: string
  author: string
  publishedAt: string
  updatedAt?: string
  excerpt: string
  categories: Category[]
  mainImage?: string
  mainImageAlt?: string
  imageWidth?: number
  imageHeight?: number
  readingTime: number
  body?: ContentBlock[]
  faq?: FaqItem[]
  isVideoObject?: boolean
  videoUrl?: string
  videoThumbnailUrl?: string
}
