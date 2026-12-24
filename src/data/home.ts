import type { ArticleSummary, Finish, ImageAsset, ProductDetail } from '@/types/content'
import { getImage } from '@/lib/images'

export type Collection = { id: string; name: string; color: string; note: string }

export const COLLECTIONS: Collection[] = [
  { id: 'retro-matte', name: 'Retro Matte', color: '#AF0009', note: '번들거림 없이 꽉 찬 레드' },
  { id: 'macximal', name: 'M·A·Cximal', color: '#EC5697', note: '부드럽게 발리는 실키 매트' },
  { id: 'studio-fix', name: 'Studio Fix', color: '#CEA778', note: '피부 톤에 맞춰 고르는 베이스' },
  { id: 'mineralize', name: 'Mineralize', color: '#E3BFB3', note: '은은한 펄로 살리는 윤기' },
]

// 제품명·가격·셰이드·색상 코드: maccosmetics.co.kr (2026-12-22 확인). 설명 문구는 직접 작성
// 셰이드 사진은 실제 MAC 제품 사진의 내용물 색을 색상 코드에 맞춰 보정한 것 (scripts/shade-tools.mjs)
export const FEATURED_PRODUCTS = {
  lipstick: {
    id: 'p-macximal', slug: 'macximal-silky-matte-lipstick', name: 'M·A·Cximal Silky Matte Lipstick', collection: 'M·A·Cximal', categoryId: 'lip', price: 39000,
    tagline: 'Silky matte lipstick',
    description: '맥 하면 떠오르는 총알 모양 립스틱\n실크처럼 발리고 매트하게 마무리돼요',
    texture: 'Silky matte',
    image: getImage('mac-lipstick-petals-red-rock', 'tall'),
    hoverImage: getImage('mac-lipstick-closeup', 'square'),
    shades: [
      { id: 'red-rock', code: '01', name: 'Red Rock', hex: '#AB1424', finish: 'matte', image: getImage('mac-lipstick-petals-red-rock', 'tall') },
      { id: 'lady-danger', code: '02', name: 'Lady Danger', hex: '#C8342A', finish: 'matte', image: getImage('mac-lipstick-petals-lady-danger', 'tall') },
      { id: 'candy-yum-yum', code: '03', name: 'Candy Yum-Yum', hex: '#EC5697', finish: 'matte', image: getImage('mac-lipstick-petals-candy-yum-yum', 'tall') },
      { id: 'morange', code: '04', name: 'Morange', hex: '#E9513E', finish: 'matte', image: getImage('mac-lipstick-petals-morange', 'tall') },
    ],
  },
  powder: {
    id: 'p-powder-plus', slug: 'studio-fix-powder-plus-foundation', name: 'Studio Fix Powder Plus Foundation', collection: 'Studio Fix', categoryId: 'face', price: 73000,
    tagline: 'Powder and foundation in one',
    description: '파우더와 파운데이션을 하나로 합친 콤팩트\n가방에 넣어 다니며 수정 화장하기 좋아요',
    texture: 'Pressed powder',
    image: getImage('mac-powder-compact-nc15', 'product'),
    hoverImage: getImage('mac-studio-fix-lid', 'product'),
    shades: [
      { id: 'pp-nc15', code: '01', name: 'NC15', hex: '#DABB96', finish: 'matte', image: getImage('mac-powder-compact-nc15', 'product') },
      { id: 'pp-nc20', code: '02', name: 'NC20', hex: '#CEA778', finish: 'matte', image: getImage('mac-powder-compact-nc20', 'product') },
      { id: 'pp-n18', code: '03', name: 'N18', hex: '#D4AB87', finish: 'matte', image: getImage('mac-powder-compact-n18', 'product') },
    ],
  },
  foundation: {
    id: 'p-studio-fix-fluid', slug: 'studio-fix-fluid', name: 'Studio Fix Fluid', collection: 'Studio Fix', categoryId: 'face', price: 73000,
    tagline: 'Soft matte foundation',
    description: '피부 결을 매끈하게 정리하는 리퀴드 파운데이션\n보송하지만 답답하지 않은 소프트 매트예요',
    texture: 'Soft matte fluid',
    image: getImage('mac-foundation-studio-nc15', 'square'),
    hoverImage: getImage('texture-cream-swatch-duo', 'square'),
    shades: [
      { id: 'sf-nc15', code: '01', name: 'NC15', hex: '#DCC1A7', finish: 'matte', image: getImage('mac-foundation-studio-nc15', 'square') },
      { id: 'sf-nc25', code: '02', name: 'NC25', hex: '#DDB88A', finish: 'matte', image: getImage('mac-foundation-studio-nc25', 'square') },
      { id: 'sf-nc35', code: '03', name: 'NC35', hex: '#C18E64', finish: 'matte', image: getImage('mac-foundation-studio-nc35', 'square') },
    ],
  },
  highlighter: {
    id: 'p-mineralize-skinfinish', slug: 'mineralize-skinfinish', name: 'Mineralize Skinfinish', collection: 'Mineralize', categoryId: 'face', price: 73000,
    tagline: 'Marbled glow powder',
    description: '마블 무늬로 구운 펄 하이라이터\n광대와 콧대에 쓸어 주면 은은하게 빛나요',
    texture: 'Baked pearl powder',
    image: getImage('mac-skinfinish-pink-soft-gentle', 'square'),
    hoverImage: getImage('texture-silver-glitter', 'square'),
    shades: [
      { id: 'soft-gentle', code: '01', name: 'Soft & Gentle', hex: '#E3BFB3', finish: 'shimmer', image: getImage('mac-skinfinish-pink-soft-gentle', 'square') },
      { id: 'global-glow', code: '02', name: 'Global Glow', hex: '#D69E79', finish: 'shimmer', image: getImage('mac-skinfinish-pink-global-glow', 'square') },
      { id: 'lightscapade', code: '03', name: 'Lightscapade', hex: '#F5E7CD', finish: 'shimmer', image: getImage('mac-skinfinish-pink-lightscapade', 'square') },
    ],
  },
  retroMatte: {
    id: 'p-retro-matte', slug: 'retro-matte-lipstick', name: 'Retro Matte Lipstick', collection: 'Retro Matte', categoryId: 'lip', price: 38000,
    tagline: 'Full matte lipstick',
    description: '윤기를 완전히 걷어 낸 진한 매트 립스틱\n한 번만 발라도 색이 또렷하게 올라와요',
    texture: 'Full matte',
    image: getImage('mac-lipstick-diagonal-ruby-woo', 'product'),
    hoverImage: getImage('texture-red-lipstick-smear', 'square'),
    shades: [
      { id: 'ruby-woo', code: '01', name: 'Ruby Woo', hex: '#AF0009', finish: 'matte', image: getImage('mac-lipstick-diagonal-ruby-woo', 'product') },
      { id: 'dangerous', code: '02', name: 'Dangerous', hex: '#DD3D31', finish: 'matte', image: getImage('mac-lipstick-diagonal-dangerous', 'product') },
      { id: 'all-fired-up', code: '03', name: 'All Fired Up', hex: '#DE0C56', finish: 'matte', image: getImage('mac-lipstick-diagonal-all-fired-up', 'product') },
      { id: 'flat-out-fabulous', code: '04', name: 'Flat Out Fabulous', hex: '#C21E7C', finish: 'matte', image: getImage('mac-lipstick-diagonal-flat-out-fabulous', 'product') },
    ],
  },
} satisfies Record<string, ProductDetail>

export const COVER_STORY: ArticleSummary = {
  id: 'a-five-minute-red', slug: 'five-minutes-to-red', title: 'Five Minutes to Red',
  dek: '씻고 나와 거울 앞에서 5분, 레드 립 하나로 끝내는 외출 준비',
  topic: 'lookbook', issue: 'Issue 01', readMinutes: 5, publishedAt: '2026-12-18',
  cover: getImage('editorial-mac-mirror', 'landscape', { mobile: 'portrait' }),
}

export const LATEST_ARTICLES: ArticleSummary[] = [
  {
    id: 'a-wet-look', slug: 'the-return-of-wet-look', title: 'The Return of Wet Look',
    dek: '다시 유행하는 촉촉한 글로스 립',
    topic: 'trend', issue: 'Issue 01', readMinutes: 6, publishedAt: '2026-12-01',
    cover: getImage('editorial-red-frame-gloss', 'square'),
  },
  {
    id: 'a-brush-edit', slug: 'the-brush-edit', title: 'The Brush Edit',
    dek: '눈, 볼, 입술에 하나씩만 갖춰도 충분한 브러시',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 5, publishedAt: '2026-12-12',
    cover: getImage('editorial-mac-brushes', 'square'),
  },
  {
    id: 'a-red-black', slug: 'red-lip-black-wing', title: 'Red Lip, Black Wing',
    dek: '레드 립과 블랙 아이라인만으로 끝내는 메이크업',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 4, publishedAt: '2026-12-08',
    cover: getImage('editorial-red-gloss-wing', 'square'),
  },
]

export type Trend = { id: string; name: string; note: string; image: ImageAsset }

export const TRENDS: Trend[] = [
  { id: 'true-red', name: 'True Red', note: '입술과 손끝을 같은 레드로', image: getImage('model-true-red-nails', 'tall') },
  { id: 'deep-wine', name: 'Deep Wine', note: '한 톤 눌러 더 깊어진 와인 레드', image: getImage('model-red-lip-pearl', 'tall') },
  { id: 'nude-gloss', name: 'Nude Gloss', note: '내 입술 색에 윤기만 더한 글로스', image: getImage('model-nude-gloss', 'tall') },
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
