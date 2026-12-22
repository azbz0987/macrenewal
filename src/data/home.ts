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
export const FEATURED_PRODUCTS = {
  lipstick: {
    id: 'p-macximal', slug: 'macximal-silky-matte-lipstick', name: 'M·A·Cximal Silky Matte Lipstick', collection: 'M·A·Cximal', categoryId: 'lip', price: 39000,
    tagline: 'Silky matte lipstick',
    description: '맥 하면 떠오르는 총알 모양 립스틱\n실크처럼 발리고 매트하게 마무리돼요',
    texture: 'Silky matte',
    image: getImage('mac-lipstick-petals', 'tall'),
    hoverImage: getImage('mac-lipstick-closeup', 'square'),
    shades: [
      { id: 'red-rock', code: '01', name: 'Red Rock', hex: '#AB1424', finish: 'matte' },
      { id: 'lady-danger', code: '02', name: 'Lady Danger', hex: '#C8342A', finish: 'matte' },
      { id: 'candy-yum-yum', code: '03', name: 'Candy Yum-Yum', hex: '#EC5697', finish: 'matte' },
      { id: 'morange', code: '04', name: 'Morange', hex: '#E9513E', finish: 'matte' },
    ],
  },
  powder: {
    id: 'p-powder-plus', slug: 'studio-fix-powder-plus-foundation', name: 'Studio Fix Powder Plus Foundation', collection: 'Studio Fix', categoryId: 'face', price: 73000,
    tagline: 'Powder and foundation in one',
    description: '파우더와 파운데이션을 하나로 합친 콤팩트\n가방에 넣어 다니며 수정 화장하기 좋아요',
    texture: 'Pressed powder',
    image: getImage('mac-powder-compact', 'product'),
    hoverImage: getImage('product-brush-hot-pink', 'product'),
    shades: [
      { id: 'pp-nc15', code: '01', name: 'NC15', hex: '#DABB96', finish: 'matte' },
      { id: 'pp-nc20', code: '02', name: 'NC20', hex: '#CEA778', finish: 'matte' },
      { id: 'pp-n18', code: '03', name: 'N18', hex: '#D4AB87', finish: 'matte' },
    ],
  },
  foundation: {
    id: 'p-studio-fix-fluid', slug: 'studio-fix-fluid', name: 'Studio Fix Fluid', collection: 'Studio Fix', categoryId: 'face', price: 73000,
    tagline: 'Soft matte foundation',
    description: '피부 결을 매끈하게 정리하는 리퀴드 파운데이션\n보송하지만 답답하지 않은 소프트 매트예요',
    texture: 'Soft matte fluid',
    image: getImage('mac-foundation-bottle', 'square'),
    hoverImage: getImage('texture-cream-swatch-duo', 'square'),
    shades: [
      { id: 'sf-nc15', code: '01', name: 'NC15', hex: '#DCC1A7', finish: 'matte' },
      { id: 'sf-nc25', code: '02', name: 'NC25', hex: '#DDB88A', finish: 'matte' },
      { id: 'sf-nc35', code: '03', name: 'NC35', hex: '#C18E64', finish: 'matte' },
    ],
  },
  highlighter: {
    id: 'p-mineralize-skinfinish', slug: 'mineralize-skinfinish', name: 'Mineralize Skinfinish', collection: 'Mineralize', categoryId: 'face', price: 73000,
    tagline: 'Marbled glow powder',
    description: '마블 무늬로 구운 펄 하이라이터\n광대와 콧대에 쓸어 주면 은은하게 빛나요',
    texture: 'Baked pearl powder',
    image: getImage('mac-skinfinish-pink', 'square'),
    hoverImage: getImage('texture-pink-iridescent-glitter', 'square'),
    shades: [
      { id: 'soft-gentle', code: '01', name: 'Soft & Gentle', hex: '#E3BFB3', finish: 'shimmer' },
      { id: 'global-glow', code: '02', name: 'Global Glow', hex: '#D69E79', finish: 'shimmer' },
      { id: 'lightscapade', code: '03', name: 'Lightscapade', hex: '#F5E7CD', finish: 'shimmer' },
    ],
  },
  retroMatte: {
    id: 'p-retro-matte', slug: 'retro-matte-lipstick', name: 'Retro Matte Lipstick', collection: 'Retro Matte', categoryId: 'lip', price: 38000,
    tagline: 'Full matte lipstick',
    description: '윤기를 완전히 걷어 낸 진한 매트 립스틱\n한 번만 발라도 색이 또렷하게 올라와요',
    texture: 'Full matte',
    image: getImage('mac-lipstick-diagonal', 'product'),
    hoverImage: getImage('texture-red-lipstick-smear', 'square'),
    shades: [
      { id: 'ruby-woo', code: '01', name: 'Ruby Woo', hex: '#AF0009', finish: 'matte' },
      { id: 'dangerous', code: '02', name: 'Dangerous', hex: '#DD3D31', finish: 'matte' },
      { id: 'all-fired-up', code: '03', name: 'All Fired Up', hex: '#DE0C56', finish: 'matte' },
      { id: 'flat-out-fabulous', code: '04', name: 'Flat Out Fabulous', hex: '#C21E7C', finish: 'matte' },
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
    cover: getImage('editorial-wet-pink-lips', 'square'),
  },
  {
    id: 'a-hot-pink-lids', slug: 'hot-pink-lids-field-guide', title: 'Hot Pink Lids: A Field Guide',
    dek: '눈꼬리까지 번지는 핫핑크 섀도, 뭉침 없이 올리는 3단계',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 5, publishedAt: '2026-12-12',
    cover: getImage('editorial-pink-lid-open', 'square'),
  },
  {
    id: 'a-red-black', slug: 'red-lip-black-wing', title: 'Red Lip, Black Wing',
    dek: '레드 립과 블랙 아이라인만으로 끝내는 메이크업',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 4, publishedAt: '2026-12-08',
    cover: getImage('editorial-red-lip-black-wing', 'square'),
  },
]

export type Trend = { id: string; name: string; note: string; image: ImageAsset }

export const TRENDS: Trend[] = [
  { id: 'true-red', name: 'True Red', note: '군더더기 없이 레드 립 하나로 승부', image: getImage('model-red-lip-duo', 'tall') },
  { id: 'satin-magenta', name: 'Satin Magenta', note: '새틴처럼 매끈하게 채운 마젠타 립', image: getImage('model-magenta-satin', 'tall') },
  { id: 'wet-pink', name: 'Wet Pink', note: '핫핑크 섀도 위에 얹은 촉촉한 광', image: getImage('model-wet-pink-lid', 'tall') },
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
