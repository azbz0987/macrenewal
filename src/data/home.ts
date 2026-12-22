import type { ArticleSummary, Finish, ImageAsset, ProductDetail } from '@/types/content'
import { getImage } from '@/lib/images'

export type Collection = { id: string; name: string; color: string; note: string }

export const COLLECTIONS: Collection[] = [
  { id: 'chrome-lacquer', name: 'Chrome Lacquer', color: '#7A0F3F', note: '거울처럼 매끈한 립과 네일' },
  { id: 'heat-wave', name: 'Heat Wave', color: '#FF5B35', note: '은은하게 달아오르는 코럴 치크' },
  { id: 'liquid-metal', name: 'Liquid Metal', color: '#C8C8D0', note: '빛에 따라 달라지는 메탈릭 펄' },
  { id: 'pink-noise', name: 'Pink Noise', color: '#FF2D8D', note: '한 번에 또렷한 비비드 핑크' },
]

export const FEATURED_PRODUCTS = {
  lipstick: {
    id: 'p-red-alert', slug: 'red-alert-lipstick', name: 'Red Alert Lipstick', collection: 'Chrome Lacquer', categoryId: 'lip', price: 36000,
    tagline: 'High-shine red lipstick',
    description: '한 번만 발라도 또렷하게 발색되는 레드 립스틱\n입술 주름 사이까지 매끈하게 밀착돼요',
    texture: 'High-shine lacquer',
    image: getImage('product-lipstick-red-stage', 'product'),
    hoverImage: getImage('texture-red-gloss-liquid', 'square'),
    shades: [
      { id: 'red-alert', code: '01', name: 'Red Alert', hex: '#D0202A', finish: 'gloss' },
      { id: 'hot-wire', code: '02', name: 'Hot Wire', hex: '#D4006A', finish: 'gloss' },
      { id: 'night-lacquer', code: '03', name: 'Night Lacquer', hex: '#7A0F3F', finish: 'gloss' },
    ],
  },
  powder: {
    id: 'p-heat-flush', slug: 'heat-flush-powder', name: 'Heat Flush Powder', collection: 'Heat Wave', categoryId: 'face', price: 32000,
    tagline: 'Buildable coral blush',
    description: '여러 번 덧발라도 뭉치지 않는 코럴 블러셔\n고운 파우더가 양 볼에 자연스럽게 퍼져요',
    texture: 'Soft-focus powder',
    image: getImage('product-brush-hot-pink', 'product', { focal: '50% 100%' }),
    hoverImage: getImage('product-powder-orange-brush', 'product'),
    shades: [
      { id: 'burn', code: '01', name: 'Burn', hex: '#FF6A3D', finish: 'matte' },
      { id: 'flare', code: '02', name: 'Flare', hex: '#FF8E6B', finish: 'matte' },
      { id: 'ember', code: '03', name: 'Ember', hex: '#D9481F', finish: 'shimmer' },
    ],
  },
  mascara: {
    id: 'p-loud-lash', slug: 'loud-lash-mascara', name: 'Loud Lash Mascara', collection: 'Pink Noise', categoryId: 'eye', price: 28000,
    tagline: 'Color volume mascara',
    description: '짧은 속눈썹까지 한 올씩 잡아주는 컬러 마스카라\n뿌리부터 끝까지 선명하게 올라와요',
    texture: 'Buildable color coat',
    image: getImage('product-mascara-magenta', 'product', { focal: '50% 88%' }),
    hoverImage: getImage('texture-pink-red-discs', 'square'),
    shades: [
      { id: 'feedback', code: '01', name: 'Feedback', hex: '#E0218A', finish: 'gloss' },
      { id: 'blackout', code: '02', name: 'Blackout', hex: '#17171A', finish: 'matte' },
    ],
  },
  highlighter: {
    id: 'p-molten-highlighter', slug: 'molten-highlighter', name: 'Molten Highlighter', collection: 'Liquid Metal', categoryId: 'face', price: 24000,
    tagline: 'Pressed metallic highlighter',
    description: '광대와 콧대에 톡톡 얹는 프레스드 하이라이터\n촘촘한 펄이 들뜨지 않고 피부에 밀착돼요',
    texture: 'Pressed metallic',
    image: getImage('product-compact-orange', 'product'),
    hoverImage: getImage('texture-gold-glitter', 'square'),
    shades: [
      { id: 'peach-coin', code: '01', name: 'Peach Coin', hex: '#F2B183', finish: 'metallic' },
      { id: 'fuse', code: '02', name: 'Fuse', hex: '#E0607A', finish: 'metallic' },
      { id: 'static-gold', code: '03', name: 'Static Gold', hex: '#D9A05A', finish: 'shimmer' },
    ],
  },
  nail: {
    id: 'p-red-leak', slug: 'red-leak-nail-lacquer', name: 'Red Leak Nail Lacquer', collection: 'Chrome Lacquer', categoryId: 'nail', price: 18000,
    tagline: 'One-coat gloss nail lacquer',
    description: '한 번만 발라도 비침 없는 레드 네일\n톱코트 없이도 도톰한 광택이 남아요',
    texture: 'Wet-look lacquer',
    image: getImage('product-nail-black-drip', 'product'),
    hoverImage: getImage('texture-red-lipstick-smear', 'square'),
    shades: [
      { id: 'leak', code: '01', name: 'Leak', hex: '#B3080E', finish: 'gloss' },
      { id: 'mercury', code: '02', name: 'Mercury', hex: '#C8C8D0', finish: 'metallic' },
    ],
  },
} satisfies Record<string, ProductDetail>

export const COVER_STORY: ArticleSummary = {
  id: 'a-eyelid', slug: 'color-outside-the-lid', title: 'Color Outside the Lid',
  dek: '눈두덩을 넘어 눈썹뼈까지 올린 핫핑크 섀도, 경계 없이 블렌딩하는 방법',
  topic: 'lookbook', issue: 'Issue 01', readMinutes: 7, publishedAt: '2026-12-18',
  cover: getImage('editorial-hot-pink-wing-macro', 'landscape', { mobile: 'portrait' }),
}

export const LATEST_ARTICLES: ArticleSummary[] = [
  {
    id: 'a-wet-look', slug: 'the-return-of-wet-look', title: 'The Return of Wet Look',
    dek: '다시 유행하는 촉촉한 글로스 립',
    topic: 'trend', issue: 'Issue 01', readMinutes: 6, publishedAt: '2026-12-01',
    cover: getImage('texture-pink-gloss-lips', 'square'),
  },
  {
    id: 'a-glass-lids', slug: 'glass-lids-field-guide', title: 'Glass Lids: A Field Guide',
    dek: '유리알처럼 빛나는 눈두덩, 끈적임 없이 올리는 3단계',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 5, publishedAt: '2026-12-12',
    cover: getImage('hero-home-glossy-glow', 'hero-split', { focal: '50% 15%' }),
  },
  {
    id: 'a-orange-nude', slug: 'orange-is-the-new-nude', title: 'Orange Is the New Nude',
    dek: '웜톤도 쿨톤도 어울리는 오렌지 메이크업',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 4, publishedAt: '2026-12-08',
    cover: getImage('editorial-orange-lip-tint', 'square'),
  },
]

export type Trend = { id: string; name: string; note: string; image: ImageAsset }

export const TRENDS: Trend[] = [
  { id: 'red-orange', name: 'Red on Orange', note: '레드 립에 핫핑크 귀걸이 하나로 끝내는 컬러 매치', image: getImage('model-red-vinyl-pink-earring', 'tall') },
  { id: 'glass-red', name: 'Glass Red', note: '입술 산까지 도톰하게 채운 레드 글로스', image: getImage('editorial-red-gloss-apply', 'tall') },
  { id: 'fuchsia-line', name: 'Fuchsia Line', note: '눈꼬리에만 가늘게 얹은 푸시아 아이라인', image: getImage('model-fuchsia-blazer', 'tall') },
]

export type LabShade = { id: string; name: string; hex: string }
// 팔레트는 고르는 재미를 위해 사진 톤 기준과 별개로 여러 색을 사용
export const LAB_SHADES: LabShade[] = [
  { id: 'mirror-pink', name: 'Mirror Pink', hex: '#FF2D8D' },
  { id: 'burn', name: 'Burn', hex: '#FF6A3D' },
  { id: 'static-gold', name: 'Static Gold', hex: '#E0B04C' },
  { id: 'teal-flood', name: 'Teal Flood', hex: '#19A7A8' },
  { id: 'ultraviolet', name: 'Ultraviolet', hex: '#7B3FF2' },
  { id: 'mercury', name: 'Mercury', hex: '#C8C8D0' },
]

/** gain: 무채색으로 바꾼 뒤 밝기 보정값. 원본 사진 톤이 달라도 선택한 컬러에 가깝게 보이도록 */
export type LabFinish = { id: Finish; label: string; image: ImageAsset; gain: number }
export const LAB_FINISHES: LabFinish[] = [
  { id: 'gloss', label: 'Gloss', image: getImage('texture-red-gloss-liquid', 'square'), gain: 2.6 },
  { id: 'matte', label: 'Matte', image: getImage('texture-red-lipstick-smear', 'square'), gain: 4 },
  { id: 'shimmer', label: 'Shimmer', image: getImage('texture-silver-glitter', 'square'), gain: 1.7 },
  { id: 'metallic', label: 'Metallic', image: getImage('texture-chrome-flow', 'wide'), gain: 1.7 },
]
