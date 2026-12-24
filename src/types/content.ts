export type ImageAsset = {
  src: string
  alt: string
  width: number
  height: number
  /** object-position 값 (예: '50% 30%') */
  focal?: string
  /** 반응형 srcset (src/lib/images.ts가 생성) */
  avif?: string
  webp?: string
  /** 로딩 전 배경색 */
  color?: string
  /** 1024px 미만에서 쓰는 별도 크롭 (아트 디렉션) */
  mobile?: ImageAsset
}

export type Finish = 'matte' | 'gloss' | 'shimmer' | 'metallic'

export type Shade = {
  id: string
  code: string
  name: string
  hex: string
  finish: Finish
  /** 이 셰이드로 찍은 제품 사진. 없으면 제품 대표 사진을 사용 */
  image?: ImageAsset
  /** 발색·질감 컷 */
  texture?: ImageAsset
}

export type CategoryId = 'lip' | 'eye' | 'face' | 'nail'

export type ProductSummary = {
  id: string
  slug: string
  name: string
  collection: string
  categoryId: CategoryId
  price: number
  shades: Shade[]
  image: ImageAsset
  hoverImage: ImageAsset
}

export type ProductDetail = ProductSummary & {
  tagline: string
  description: string
  texture: string
}

export type ArticleTopic = 'trend' | 'lookbook' | 'backstage' | 'how-to'

export type ArticleSummary = {
  id: string
  slug: string
  title: string
  dek: string
  topic: ArticleTopic
  issue: string
  readMinutes: number
  publishedAt: string
  cover: ImageAsset
}

export type NavItem = { label: string; to: string }
export type SocialLink = { label: string; href: string }
