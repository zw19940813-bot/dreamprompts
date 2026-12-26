import type { Post } from './types'

export const guideTopics = [
  { slug: 'video-reverse-prompt', name: 'Reverse prompting', summary: 'Break reference footage into shots, motion, and sound.' },
  { slug: 'four-panel-storyboard-prompt', name: 'Storyboard systems', summary: 'Plan a four-beat story in a single contact sheet.' },
  { slug: 'seedance-2-ai-video-storyboard-prompt-guide', name: 'Seedance 2.0', summary: 'Write timeline prompts and organize visual references.' },
  { slug: 'ai-video-camera-movement-prompts', name: 'Camera movement', summary: 'Direct pans, dolly moves, orbits, and focus changes.' },
  { slug: 'ai-scene-consistency-prompt-system', name: 'Scene consistency', summary: 'Keep characters, clothing, and lighting stable across shots.' },
  { slug: 'clay-render-to-photorealistic-ai-prompt', name: 'Architecture & design', summary: 'Turn clay renders into material and lighting studies.' },
] as const

const [reverse, storyboard, seedance, camera, scene, architecture] = guideTopics
const cinematic = 'cinematic-ai-video-prompt-expert'
const connections: Record<string, readonly string[]> = {
  [reverse.slug]: [camera.slug, storyboard.slug, seedance.slug],
  [storyboard.slug]: [seedance.slug, scene.slug, reverse.slug],
  [seedance.slug]: [storyboard.slug, camera.slug, scene.slug],
  [camera.slug]: [reverse.slug, seedance.slug, cinematic],
  [scene.slug]: [storyboard.slug, architecture.slug, seedance.slug],
  [architecture.slug]: [scene.slug, cinematic, camera.slug],
  [cinematic]: [camera.slug, architecture.slug, reverse.slug],
}

export function relatedGuides(post: Post, posts: Post[]) {
  const bySlug = new Map(posts.map((item) => [item.slug, item]))
  const matches = (connections[post.slug] ?? []).flatMap((slug) => bySlug.get(slug) ?? [])
  const candidates = posts.filter((item) => item.slug !== post.slug && !matches.includes(item))
  const category = post.categories?.[0]?.slug
  const sameTopic = candidates.filter((item) => category && item.categories?.some((entry) => entry.slug === category))
  return Array.from(new Set([...matches, ...sameTopic, ...candidates])).slice(0, 3)
}

export function findGuides(posts: Post[], query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  return posts.filter((post) => {
    const topic = guideTopics.find((item) => item.slug === post.slug)
    const categories = post.categories?.map(({ title }) => title) ?? []
    const text = [post.title, post.excerpt, topic?.name, topic?.summary, ...categories].join(' ').toLowerCase()
    return terms.every((term) => text.includes(term))
  })
}
