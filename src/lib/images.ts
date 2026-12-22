import type { ImageAsset } from '@/types/content'
import manifest from '@/data/images.client.json'

/** scripts/image-sources.mjs의 PRESETS와 같은 비율 */
const RATIOS = {
  'hero-desktop': [16, 9],
  'hero-mobile': [4, 5],
  'hero-split': [4, 5],
  'hero-poster': [9, 17],
  portrait: [4, 5],
  product: [3, 4],
  tall: [2, 3],
  landscape: [3, 2],
  wide: [16, 9],
  square: [1, 1],
  thumb: [1, 1],
} as const

export type ImageName = keyof typeof manifest
export type ImagePreset = keyof typeof RATIOS

type Entry = { folder: string; alt: string; color: string; widths: Partial<Record<ImagePreset, number[]>> }

/**
 * 이미지 이름 + 크롭 → SmartImage용 ImageAsset
 * BASE_URL을 붙이므로 GitHub Pages 하위 경로에서도 동작
 */
export function getImage(
  name: ImageName,
  preset: ImagePreset,
  options: { focal?: string; mobile?: ImagePreset } = {},
): ImageAsset {
  const entry = manifest[name] as Entry
  const widths = entry.widths[preset]
  if (!widths) throw new Error(`[images] ${name}에 '${preset}' 크롭이 없음`)

  const url = (w: number, ext: 'avif' | 'webp') =>
    `${import.meta.env.BASE_URL}assets/images/${entry.folder}/${name}-${preset}-${w}.${ext}`
  const srcSet = (ext: 'avif' | 'webp') => widths.map((w) => `${url(w, ext)} ${w}w`).join(', ')
  const width = widths[widths.length - 1]
  const [rw, rh] = RATIOS[preset]

  return {
    src: url(widths[Math.min(1, widths.length - 1)], 'webp'),
    alt: entry.alt,
    width,
    height: Math.round((width * rh) / rw),
    focal: options.focal,
    color: entry.color,
    avif: srcSet('avif'),
    webp: srcSet('webp'),
    mobile: options.mobile && getImage(name, options.mobile),
  }
}
