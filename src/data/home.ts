import type { ArticleSummary, Finish, ImageAsset, ProductDetail } from '@/types/content'
import { getImage } from '@/lib/images'

export type Collection = { id: string; name: string; color: string; note: string }

export const COLLECTIONS: Collection[] = [
  { id: 'lustreglass', name: 'Lustreglass', color: '#CB0D1A', note: '글로스처럼 빛나는 쉬어 립스틱' },
  { id: 'stainglass', name: 'Stainglass', color: '#E1335A', note: '유리알처럼 맑은 립 틴트' },
  { id: 'studio-fix', name: 'Studio Fix', color: '#CA9D6F', note: '피부 톤에 맞춰 고르는 베이스' },
  { id: 'metallic-eye', name: 'Metallic Eye', color: '#485A6F', note: '녹인 금속처럼 반짝이는 섀도우' },
]

// 제품명·가격·색상 이름: maccosmetics.co.kr (2026-12-24 확인). 설명 문구는 직접 작성
// 색상 칩: 베이스는 공식몰 색상 코드, 립·아이는 공식 제품 사진에서 뽑은 색
export const FEATURED_PRODUCTS = {
  lipstick: {
    id: 'p-lustreglass-sheer-shine-lipstick', slug: 'lustreglass-sheer-shine-lipstick', name: 'Lustreglass Sheer-Shine Lipstick', collection: 'Lustreglass', categoryId: 'lip', price: 39000,
    tagline: 'Sheer shine lipstick',
    description: '립스틱처럼 바르고 글로스처럼 빛나는 쉬어 립스틱\n투명한 레드부터 펄이 든 바닐라까지 색 폭이 넓어요',
    texture: 'Sheer shine',
    image: getImage('mac-lipstick-502', 'tall'),
    hoverImage: getImage('mac-lipstick-502-texture', 'square'),
    shades: [
      { id: 'lipstick-502', code: '502', name: 'Cockney', hex: '#CB0D1A', finish: 'gloss', image: getImage('mac-lipstick-502', 'tall'), texture: getImage('mac-lipstick-502-texture', 'square') },
      { id: 'lipstick-505', code: '505', name: 'Figgy', hex: '#810653', finish: 'gloss', image: getImage('mac-lipstick-505', 'tall'), texture: getImage('mac-lipstick-505-texture', 'square') },
      { id: 'lipstick-568', code: '568', name: 'Well, Well, Well', hex: '#CC6B65', finish: 'gloss', image: getImage('mac-lipstick-568', 'tall'), texture: getImage('mac-lipstick-568-texture', 'square') },
      { id: 'lipstick-571', code: '571', name: 'Uncensored', hex: '#5D3A2B', finish: 'gloss', image: getImage('mac-lipstick-571', 'tall'), texture: getImage('mac-lipstick-571-texture', 'square') },
      { id: 'lipstick-511', code: '511', name: 'Surprise', hex: '#E8E7DF', finish: 'gloss', image: getImage('mac-lipstick-511', 'tall'), texture: getImage('mac-lipstick-511-texture', 'square') },
    ],
  },
  tint: {
    id: 'p-lustreglass-stainglass-lip-tint', slug: 'lustreglass-stainglass-lip-tint', name: 'New Lustreglass Stainglass Lip Tint', collection: 'Stainglass', categoryId: 'lip', price: 39000,
    tagline: 'Glassy lip tint',
    description: '유리알처럼 맑은 광택이 도는 립 틴트\n피치 누드부터 딥 베리까지 물들이듯 발려요',
    texture: 'Glossy tint',
    image: getImage('mac-tint-943', 'product'),
    hoverImage: getImage('mac-tint-941', 'product'),
    shades: [
      { id: 'tint-943', code: '943', name: 'XOXO', hex: '#B02531', finish: 'gloss', image: getImage('mac-tint-943', 'product') },
      { id: 'tint-941', code: '941', name: 'Grape Vinyl', hex: '#571B27', finish: 'gloss', image: getImage('mac-tint-941', 'product') },
      { id: 'tint-945', code: '945', name: 'Sneaky Pink', hex: '#E1335A', finish: 'gloss', image: getImage('mac-tint-945', 'product') },
      { id: 'tint-946', code: '946', name: 'Business Casual', hex: '#BD2E2F', finish: 'gloss', image: getImage('mac-tint-946', 'product') },
      { id: 'tint-947', code: '947', name: 'Soda Poppy', hex: '#781317', finish: 'gloss', image: getImage('mac-tint-947', 'product') },
    ],
  },
  foundation: {
    id: 'p-studio-fix-fluid', slug: 'studio-fix-fluid', name: 'Studio Fix Fluid SPF 25/PA++ Skin Balancing Complex Longwear Soft Matte Foundation', collection: 'Studio Fix', categoryId: 'face', price: 73000,
    tagline: 'Soft matte foundation',
    description: '피부 결을 매끈하게 정리하는 리퀴드 파운데이션\n보송하지만 답답하지 않은 소프트 매트예요',
    texture: 'Soft matte fluid',
    image: getImage('mac-foundation-nc7', 'square'),
    hoverImage: getImage('mac-foundation-nc7-texture', 'square'),
    shades: [
      { id: 'foundation-nc7', code: '01', name: 'NC7', hex: '#F5CAA8', finish: 'matte', image: getImage('mac-foundation-nc7', 'square'), texture: getImage('mac-foundation-nc7-texture', 'square') },
      { id: 'foundation-nc11', code: '02', name: 'NC11', hex: '#E7D1B2', finish: 'matte', image: getImage('mac-foundation-nc11', 'square'), texture: getImage('mac-foundation-nc11-texture', 'square') },
      { id: 'foundation-nc30', code: '03', name: 'NC30', hex: '#CA9D6F', finish: 'matte', image: getImage('mac-foundation-nc30', 'square'), texture: getImage('mac-foundation-nc30-texture', 'square') },
    ],
  },
  powder: {
    id: 'p-studio-fix-pro-set-blur-loose-powder', slug: 'studio-fix-pro-set-blur-loose-powder', name: 'Studio Fix Pro Set + Blur Weightless Loose Powder', collection: 'Studio Fix', categoryId: 'face', price: 60000,
    tagline: 'Weightless setting powder',
    description: '모공과 번들거림을 가볍게 눌러 주는 루스 파우더\n메이크업 마지막에 퍼프로 톡톡 두드려 주세요',
    texture: 'Loose powder',
    image: getImage('mac-powder-light', 'square'),
    hoverImage: getImage('mac-powder-light-texture', 'square'),
    shades: [
      { id: 'powder-light', code: '01', name: 'Light', hex: '#DAC6BB', finish: 'matte', image: getImage('mac-powder-light', 'square'), texture: getImage('mac-powder-light-texture', 'square') },
      { id: 'powder-medium-deep', code: '02', name: 'Medium Deep', hex: '#B1876F', finish: 'matte', image: getImage('mac-powder-medium-deep', 'square'), texture: getImage('mac-powder-medium-deep-texture', 'square') },
      { id: 'powder-lavender', code: '03', name: 'Lavender', hex: '#EBE0ED', finish: 'matte', image: getImage('mac-powder-lavender', 'square'), texture: getImage('mac-powder-lavender-texture', 'square') },
      { id: 'powder-rosy-pink', code: '04', name: 'Rosy Pink', hex: '#E0D3D9', finish: 'matte', image: getImage('mac-powder-rosy-pink', 'square'), texture: getImage('mac-powder-rosy-pink-texture', 'square') },
    ],
  },
  eyeshadow: {
    id: 'p-metallic-single-eye-shadow-compact', slug: 'metallic-single-eye-shadow-compact', name: 'Metallic Single Eye Shadow Compact', collection: 'Metallic Eye', categoryId: 'eye', price: 45000,
    tagline: 'Molten metal eye shadow',
    description: '녹인 금속처럼 반짝이는 싱글 아이섀도우\n손끝으로 한 번만 눌러 발라도 색이 또렷해요',
    texture: 'Metallic powder',
    image: getImage('mac-eyeshadow-after-party', 'product'),
    hoverImage: getImage('mac-eyeshadow-after-party-texture', 'square'),
    shades: [
      { id: 'eyeshadow-after-party', code: '01', name: 'After Party', hex: '#95264F', finish: 'metallic', image: getImage('mac-eyeshadow-after-party', 'product'), texture: getImage('mac-eyeshadow-after-party-texture', 'square') },
      { id: 'eyeshadow-blueprint', code: '02', name: 'Blueprint', hex: '#485A6F', finish: 'metallic', image: getImage('mac-eyeshadow-blueprint', 'product'), texture: getImage('mac-eyeshadow-blueprint-texture', 'square') },
      { id: 'eyeshadow-cash-in', code: '03', name: 'Cash In', hex: '#4D796B', finish: 'metallic', image: getImage('mac-eyeshadow-cash-in', 'product'), texture: getImage('mac-eyeshadow-cash-in-texture', 'square') },
      { id: 'eyeshadow-objet-dart', code: '04', name: "Objet D'Art", hex: '#B5693B', finish: 'metallic', image: getImage('mac-eyeshadow-objet-dart', 'product'), texture: getImage('mac-eyeshadow-objet-dart-texture', 'square') },
      { id: 'eyeshadow-yes-to-sequins', code: '05', name: 'Yes to Sequins', hex: '#D8A288', finish: 'metallic', image: getImage('mac-eyeshadow-yes-to-sequins', 'product'), texture: getImage('mac-eyeshadow-yes-to-sequins-texture', 'square') },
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

export type LabLook = { id: string; name: string; note: string; image: ImageAsset }
export type LabFinish = { id: Finish; label: string; looks: LabLook[] }
// 색을 덧입히지 않고 실제 텍스처·발색 사진을 그대로 보여줌
export const LAB_FINISHES: LabFinish[] = [
  {
    id: 'gloss', label: 'Gloss',
    looks: [
      { id: 'glass-red', name: 'Glass Red', note: '입술 위로 빛이 흐르는 투명한 레드', image: getImage('editorial-red-gloss-apply', 'square', { focal: '50% 8%' }) },
      { id: 'liquid-red', name: 'Liquid Red', note: '물감처럼 진하고 매끈한 글로스', image: getImage('texture-red-gloss-liquid', 'square') },
      { id: 'wet-pink', name: 'Wet Pink', note: '방금 바른 듯 촉촉한 핑크', image: getImage('texture-pink-gloss-lips', 'square') },
    ],
  },
  {
    id: 'matte', label: 'Matte',
    looks: [
      { id: 'pure-red', name: 'Pure Red', note: '결까지 보이는 꽉 찬 매트 레드', image: getImage('texture-red-lipstick-smear', 'square') },
      { id: 'hot-orange', name: 'Hot Orange', note: '한 번만 그어도 선명한 오렌지', image: getImage('texture-orange-lipstick-smear', 'square') },
      { id: 'nude-to-red', name: 'Nude to Red', note: '누드부터 레드까지 한눈에 보는 발색', image: getImage('texture-lip-swatch-pink', 'square') },
    ],
  },
  {
    id: 'shimmer', label: 'Shimmer',
    looks: [
      { id: 'gold-lip', name: 'Gold Lip', note: '입술 가운데만 톡톡 올린 금빛 펄', image: getImage('texture-glitter-lip', 'square') },
      { id: 'gold-dust', name: 'Gold Dust', note: '촘촘하게 반짝이는 골드 글리터', image: getImage('texture-gold-glitter', 'square') },
      { id: 'violet-ice', name: 'Violet Ice', note: '보는 각도마다 색이 바뀌는 펄', image: getImage('texture-pink-iridescent-glitter', 'square') },
    ],
  },
  {
    id: 'metallic', label: 'Metallic',
    looks: [
      { id: 'chrome-lip', name: 'Chrome Lip', note: '입술에 거울을 씌운 듯한 실버', image: getImage('brand-chrome-lips', 'square') },
      { id: 'liquid-chrome', name: 'Liquid Chrome', note: '녹은 금속처럼 흐르는 크롬', image: getImage('texture-chrome-flow', 'wide') },
      { id: 'oil-slick', name: 'Oil Slick', note: '블루와 골드가 번지는 오일 광택', image: getImage('texture-chrome-iridescent', 'square') },
    ],
  },
]
