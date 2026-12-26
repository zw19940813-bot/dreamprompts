import { cache } from 'react'
import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import type { Post, Prompt } from './types'
import { demoPosts, demoPrompts } from './fallback-data'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const apiVersion = '2024-06-01'
export const isSanityConfigured = projectId !== 'placeholder'

export const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' })

const builder = imageUrlBuilder(client)
export const urlFor = (source: Parameters<typeof builder.image>[0]) => builder.image(source)

const postFields = `_id,title,"slug":slug.current,"author":coalesce(author,"DreamPrompts Editorial"),
  publishedAt,"updatedAt":_updatedAt,excerpt,
  "categories":categories[]->{title,"slug":slug.current,description},
  "mainImage":mainImage.asset->url,"mainImageAlt":mainImage.alt,
  "imageWidth":mainImage.asset->metadata.dimensions.width,"imageHeight":mainImage.asset->metadata.dimensions.height,
  "readingTime":round(length(pt::text(body))/5/180 + 1)`

const publishedPosts = '*[_type == "post" && defined(slug.current) && publishedAt <= now()]'
const cacheOptions = { next: { revalidate: 60 } }

export const getPosts = cache(async (): Promise<Post[]> => {
  if (!isSanityConfigured) return demoPosts
  return client.fetch(publishedPosts + ' | order(publishedAt desc, slug.current asc){' + postFields + '}', {}, cacheOptions)
})

export const getPost = cache(async (slug: string): Promise<Post | null> => {
  if (!isSanityConfigured) return demoPosts.find((post) => post.slug === slug) ?? null
  return client.fetch(publishedPosts + '[slug.current == $slug][0]{' + postFields + ',body,faq}', { slug }, cacheOptions)
})

export const getPrompts = cache(async (): Promise<Prompt[]> => {
  if (!isSanityConfigured) return demoPrompts
  return client.fetch('*[_type == "promptCard"] | order(_createdAt desc, _id asc){_id,title,promptText,tags}', {}, cacheOptions)
})
