import type { ArticleSummary, Finish, ImageAsset, ProductDetail } from '@/types/content'
import { getImage } from '@/lib/images'

export type Collection = { id: string; name: string; color: string; note: string }

export const COLLECTIONS: Collection[] = [
  { id: 'chrome-lacquer', name: 'Chrome Lacquer', color: '#7A0F3F', note: '유리처럼 반사되는 립과 네일' },
  { id: 'heat-wave', name: 'Heat Wave', color: '#FF5B35', note: '달아오른 볼, 번지는 코럴' },
  { id: 'liquid-metal', name: 'Liquid Metal', color: '#C8C8D0', note: '녹아내린 금속 같은 반사광' },
  { id: 'pink-noise', name: 'Pink Noise', color: '#FF2D8D', note: '볼륨을 끝까지 올린 핑크' },
]

export const FEATURED_PRODUCTS = {
  lipstick: {
    id: 'p-red-alert', slug: 'red-alert-lipstick', name: 'Red Alert Lipstick', collection: 'Chrome Lacquer', categoryId: 'lip', price: 36000,
    tagline: 'One swipe, everyone looks up',
    description: '멀리서도 먼저 보이는 하이샤인 레드 립스틱. 한 번에 발색되고 라커처럼 매끈한 광택으로 마무리.',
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
    tagline: 'Sun-struck color, no sun required',
    description: '햇볕에 달아오른 볼을 닮은 블러셔 파우더. 고운 입자가 뭉침 없이 번지고 여러 겹 쌓아도 맑은 발색.',
    texture: 'Soft-focus powder',
    image: getImage('product-powder-orange-brush', 'product'),
    hoverImage: getImage('texture-orange-ink-cloud', 'square'),
    shades: [
      { id: 'burn', code: '01', name: 'Burn', hex: '#FF6A3D', finish: 'matte' },
      { id: 'flare', code: '02', name: 'Flare', hex: '#FF8E6B', finish: 'matte' },
      { id: 'ember', code: '03', name: 'Ember', hex: '#D9481F', finish: 'shimmer' },
    ],
  },
  mascara: {
    id: 'p-loud-lash', slug: 'loud-lash-mascara', name: 'Loud Lash Mascara', collection: 'Pink Noise', categoryId: 'eye', price: 28000,
    tagline: 'Volume, all the way up',
    description: '속눈썹 끝까지 색을 올리는 컬러 마스카라. 가는 브러시가 짧은 속눈썹도 놓치지 않고 한 올씩 코팅.',
    texture: 'Buildable color coat',
    image: getImage('product-mascara-magenta', 'product', { focal: '50% 88%' }),
    hoverImage: getImage('texture-lip-swatch-pink', 'square'),
    shades: [
      { id: 'feedback', code: '01', name: 'Feedback', hex: '#E0218A', finish: 'gloss' },
      { id: 'blackout', code: '02', name: 'Blackout', hex: '#17171A', finish: 'matte' },
    ],
  },
  highlighter: {
    id: 'p-molten-highlighter', slug: 'molten-highlighter', name: 'Molten Highlighter', collection: 'Liquid Metal', categoryId: 'face', price: 24000,
    tagline: 'Pressed metal for cheekbones',
    description: '광대 위에서 금속처럼 반사되는 프레스드 하이라이터. 손끝으로 누르듯 바르면 광택이 가장 또렷.',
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
    tagline: 'One coat, full spill',
    description: '한 번에 덮이는 고밀도 네일 라커. 톱코트 없이도 젖은 듯한 광택.',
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
  dek: '아이섀도가 눈꺼풀을 벗어났다. 눈썹뼈까지 밀어 올린 핫핑크 메이크업의 규칙 없는 규칙.',
  topic: 'lookbook', issue: 'Issue 01', readMinutes: 7, publishedAt: '2026-12-18',
  cover: getImage('editorial-pink-eye-closeup', 'landscape', { mobile: 'portrait' }),
}

export const LATEST_ARTICLES: ArticleSummary[] = [
  {
    id: 'a-wet-look', slug: 'the-return-of-wet-look', title: 'The Return of Wet Look',
    dek: '매트의 시대가 끝나고 돌아온 유리알 입술.',
    topic: 'trend', issue: 'Issue 01', readMinutes: 6, publishedAt: '2026-12-01',
    cover: getImage('texture-glitter-lip', 'square'),
  },
  {
    id: 'a-chrome-lids', slug: 'chrome-lids-field-guide', title: 'Chrome Lids: A Field Guide',
    dek: '메탈릭 아이를 실패 없이 바르는 3단계.',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 5, publishedAt: '2026-12-12',
    cover: getImage('editorial-silver-jewel-eye', 'square'),
  },
  {
    id: 'a-orange-nude', slug: 'orange-is-the-new-nude', title: 'Orange Is the New Nude',
    dek: '피부톤을 가리지 않는 오렌지 활용법.',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 4, publishedAt: '2026-12-08',
    cover: getImage('editorial-orange-eye-macro', 'square'),
  },
]

export type Trend = { id: string; name: string; note: string; image: ImageAsset }

export const TRENDS: Trend[] = [
  { id: 'full-volume', name: 'Full-Volume Pink', note: '얼굴 전체를 캔버스로 쓰는 핑크 페인팅', image: getImage('model-pink-body-paint', 'tall') },
  { id: 'graphic-flush', name: 'Graphic Flush', note: '눈 아래 또렷하게 새긴 핑크 삼각형', image: getImage('editorial-pink-graphic-eye', 'portrait') },
  { id: 'rose-smoke', name: 'Rose Smoke', note: '눈매를 따라 번지는 로즈 핑크 스모키', image: getImage('model-rose-eye-studio', 'tall') },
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
