import type { Post } from './types'

const descriptions: Record<string, string> = {
  'camera-language-extraction': 'Camera-language extraction diagram for turning footage into a structured shot prompt',
  'json-output-structure': 'JSON output diagram showing the video overview and fields for individual shots',
  'sound-design-layers': 'Diagram separating dialogue, sound effects, music, and background ambience',
  'timeline-shot-breakdown': 'Timeline diagram dividing a reference video into consecutive shots',
  'video-reverse-prompt-cover': 'Video reverse-prompt workflow from reference footage to a structured shot list',
  'cinematic-four-panel-storyboard-cover': 'Four storyboard panels arranged in a two-by-two grid',
  'four-panel-consistency-rules': 'Four-panel storyboard rules for consistent characters, style, and panel layout',
  'image-to-storyboard-workflow': 'Workflow for turning a single reference image into a four-panel storyboard',
  'story-input-to-four-panel-workflow': 'Diagram mapping a story input to four beats from setup to resolution',
  'ai-video-camera-movement-quick-reference': 'Quick-reference chart of cinematic camera movements for video prompts',
  'ai-video-storyboard-timeline-template': 'Storyboard timeline template with ranges for consecutive shots',
  'seedance-2-ai-video-storyboard-prompt-guide-cover': 'Seedance storyboard prompt guide showing a multi-shot planning workflow',
  'seedance-2-multimodal-inputs-diagram-v2': 'Diagram showing how image, video, and audio references fit into a Seedance prompt',
  'seedance-2-video-prompt-template-matrix': 'Matrix of Seedance prompt templates for different video scenarios',
  'ai-scene-consistency-prompt-system-cover': 'Storyboard views illustrating consistent character design across shots',
  'consistent-character-camera-angles': 'The same character shown from multiple camera angles',
  'consistent-character-shot-sizes': 'The same character framed at different shot sizes',
  '20-ai-video-camera-movement-prompts-cover': 'Visual guide to twenty camera movements for AI video prompts',
  'pan-tilt-dolly-orbit-camera-movement-diagram': 'Diagram comparing pan, tilt, dolly, and orbit camera movement',
  'dolly-zoom-ai-video-prompt-example': 'Dolly zoom example illustrating a change in background perspective',
  'clay render to photorealistic ai prompt': 'Clay render compared with a material and lighting study of the same architecture',
  'clay-render-to-photorealistic-interior-hero': 'Clay interior render compared with its photorealistic visualization',
  'sketchup-to-photorealistic-villa-example': 'Villa visualization showing materials and light applied to SketchUp geometry',
  'photorealistic-wabi-sabi-interior-pbr': 'Wabi-sabi interior visualization with natural materials and soft light',
  'cinematic-ai-video-prompt-engineer-hero': 'Illustration introducing the cinematic video prompt workflow',
  'realistic-ai-video-prompt-dog-snow': 'Puppy running through snow in a cinematic video prompt example',
  'cinematic-city-night-ai-video-prompt': 'City traffic at night in a cinematic video prompt example',
}

export function isFilename(value: string) {
  return /^[a-z0-9]+(?:[-_][a-z0-9]+)+(?:\.[a-z0-9]+)?$/i.test(value)
}

export function imageAlt(value: string | undefined, fallback = '') {
  const alt = value?.trim()
  if (!alt) return fallback
  return descriptions[alt.toLowerCase()] ?? (isFilename(alt) ? fallback : alt)
}

export function coverAlt(post: Post) {
  return imageAlt(post.mainImageAlt, 'Illustration for ' + post.title)
}
