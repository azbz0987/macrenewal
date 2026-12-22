/**
 * 스타일 가이드 전용 샘플 데이터
 * 이미지는 임시 SVG 아트 → STEP 04에서 실제 사진으로 교체, 실제 콘텐츠는 STEP 05의 src/data/*.json
 */
import type { ArticleSummary, ImageAsset, ProductDetail } from '@/types/content'
import productLacquer from '@/assets/placeholders/product-lacquer.svg'
import textureLacquer from '@/assets/placeholders/texture-lacquer.svg'
import productBlush from '@/assets/placeholders/product-blush.svg'
import textureBlush from '@/assets/placeholders/texture-blush.svg'
import productMetal from '@/assets/placeholders/product-metal.svg'
import textureMetal from '@/assets/placeholders/texture-metal.svg'
import coverWet from '@/assets/placeholders/cover-wet-look.svg'
import coverOrange from '@/assets/placeholders/cover-orange.svg'
import coverChrome from '@/assets/placeholders/cover-chrome.svg'

const img = (src: string, alt: string, focal?: string): ImageAsset => ({ src, alt, width: 900, height: 1200, focal })

export const SAMPLE_PRODUCTS: ProductDetail[] = [
  {
    id: 'p-lacquer-gloss',
    slug: 'lacquer-lip-gloss',
    name: 'Lacquer Lip Gloss',
    collection: 'Chrome Lacquer',
    categoryId: 'lip',
    price: 32000,
    tagline: 'Glass-like shine, zero stickiness',
    description: '유리처럼 반사되는 하이샤인 립 글로스. 얇게 한 번이면 투명한 광택, 겹쳐 바르면 라커처럼 진한 컬러.',
    texture: 'High-shine gloss',
    image: img(productLacquer, 'Lacquer Lip Gloss 핑크 튜브 제품 컷'),
    hoverImage: img(textureLacquer, '핫핑크 글로스 텍스처 클로즈업'),
    shades: [
      { id: 'mirror-pink', code: '01', name: 'Mirror Pink', hex: '#FF2D8D', finish: 'gloss' },
      { id: 'clear-coat', code: '02', name: 'Clear Coat', hex: '#F7D9E6', finish: 'gloss' },
      { id: 'hot-wire', code: '03', name: 'Hot Wire', hex: '#D4006A', finish: 'gloss' },
      { id: 'candy-glass', code: '04', name: 'Candy Glass', hex: '#FF79B4', finish: 'shimmer' },
      { id: 'night-lacquer', code: '05', name: 'Night Lacquer', hex: '#7A0F3F', finish: 'gloss' },
      { id: 'chrome-kiss', code: '06', name: 'Chrome Kiss', hex: '#C8C8D0', finish: 'metallic' },
    ],
  },
  {
    id: 'p-liquid-blush',
    slug: 'liquid-blush',
    name: 'Liquid Blush',
    collection: 'Heat Wave',
    categoryId: 'face',
    price: 29000,
    tagline: 'Sun-flushed color that melts in',
    description: '햇볕에 달아오른 볼을 닮은 리퀴드 블러시. 손끝으로 두드리면 피부에 녹아들고 은은한 광택으로 마무리.',
    texture: 'Dewy liquid',
    image: img(productBlush, 'Liquid Blush 오렌지 튜브 제품 컷'),
    hoverImage: img(textureBlush, '오렌지 블러시 텍스처 클로즈업'),
    shades: [
      { id: 'burn', code: '03', name: 'Burn', hex: '#FF6A3D', finish: 'gloss' },
      { id: 'flare', code: '04', name: 'Flare', hex: '#FF8E6B', finish: 'matte' },
      { id: 'ember', code: '05', name: 'Ember', hex: '#D9481F', finish: 'shimmer' },
    ],
  },
  {
    id: 'p-metal-highlighter',
    slug: 'metal-highlighter',
    name: 'Metal Highlighter',
    collection: 'Liquid Metal',
    categoryId: 'face',
    price: 35000,
    tagline: 'Liquid chrome for cheekbones',
    description: '액체 금속처럼 흐르는 하이라이터. 광대·콧등·쇄골에 얇게 올려 크롬 같은 반사광을 만드는 메탈릭 텍스처.',
    texture: 'Metallic fluid',
    image: img(productMetal, 'Metal Highlighter 크롬 튜브 제품 컷'),
    hoverImage: img(textureMetal, '크롬 메탈 텍스처 클로즈업'),
    shades: [
      { id: 'mercury', code: '02', name: 'Mercury', hex: '#C8C8D0', finish: 'metallic' },
      { id: 'rose-chrome', code: '03', name: 'Rose Chrome', hex: '#E7B7C8', finish: 'metallic' },
    ],
  },
]

export const SAMPLE_ARTICLES: ArticleSummary[] = [
  {
    id: 'a-wet-look',
    slug: 'the-return-of-wet-look',
    title: 'The Return of Wet Look',
    dek: '매트의 시대가 끝났다. 올 시즌 런웨이를 채운 건 방금 물에서 나온 듯한 피부와 유리처럼 빛나는 입술.',
    topic: 'trend',
    issue: 'Issue 01',
    readMinutes: 6,
    publishedAt: '2026-12-01',
    cover: img(coverWet, '검정 배경 위 핑크 글로스 입술을 강조한 얼굴 일러스트', '50% 40%'),
  },
  {
    id: 'a-orange-nude',
    slug: 'orange-is-the-new-nude',
    title: 'Orange Is the New Nude',
    dek: '누드 립의 기준이 바뀌고 있다. 피부톤을 가리지 않는 오렌지 코랄 5가지 활용법.',
    topic: 'how-to',
    issue: 'Issue 02',
    readMinutes: 4,
    publishedAt: '2026-12-08',
    cover: img(coverOrange, '소프트핑크 배경 위로 흘러내리는 오렌지 글로스'),
  },
  {
    id: 'a-chrome-lids',
    slug: 'chrome-lids-field-guide',
    title: 'Chrome Lids: A Field Guide',
    dek: '메탈릭 아이를 실패 없이 바르는 방법. 베이스부터 마무리까지 3단계.',
    topic: 'lookbook',
    issue: 'Issue 02',
    readMinutes: 5,
    publishedAt: '2026-12-12',
    cover: img(coverChrome, '핫핑크 배경 위 크롬 구체 그래픽'),
  },
]

export const BROKEN_IMAGE: ImageAsset = {
  src: '/missing-image-for-fallback-demo.jpg',
  alt: '로딩에 실패한 이미지 (대체 이미지 시연)',
  width: 900,
  height: 1200,
}
