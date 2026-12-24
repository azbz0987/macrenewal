// GLOSSY 이미지 원본 목록 (STEP 03)
// - 모든 항목은 실제 접속해 확인한 Unsplash / Pexels 사진 페이지 기준
// - Unsplash: "무료 사진" 표기 + Unsplash+ 아님 확인 → Unsplash License
// - Pexels: Pexels License (무료 사용, 출처 표기 의무 없음)
// - 이 파일이 원본 기준. scripts/build-images.mjs가 읽어서
//   public/assets/images/** 와 src/data/images.generated.json 을 만든다.

/** 크롭 비율 프리셋 → 출력 폭 목록 */
export const PRESETS = {
  'hero-desktop': { ratio: [16, 9], widths: [960, 1600, 2400] },
  'hero-mobile': { ratio: [4, 5], widths: [480, 828, 1080] },
  'hero-cutout': { ratio: [3, 2], widths: [960, 1600, 2400] }, // 검은 배경에 이어지는 히어로 인물
  'hero-split': { ratio: [4, 5], widths: [480, 828, 1200, 1800] }, // 화면을 반으로 나눈 히어로의 사진 쪽
  portrait: { ratio: [4, 5], widths: [480, 800, 1200] }, // .ratio-portrait
  product: { ratio: [3, 4], widths: [400, 720, 1080] }, // .ratio-product
  tall: { ratio: [2, 3], widths: [480, 800, 1200] }, // .ratio-tall
  landscape: { ratio: [3, 2], widths: [640, 1200, 1800] }, // .ratio-landscape
  wide: { ratio: [16, 9], widths: [960, 1600, 2400] }, // .ratio-wide
  square: { ratio: [1, 1], widths: [400, 800, 1200] }, // .ratio-square
  thumb: { ratio: [1, 1], widths: [240, 480] },
}

// 카테고리 9종 (지침 2번)
export const CATEGORIES = [
  'Hero Campaign',
  'Brand Visual',
  'Product Photography',
  'Makeup Editorial',
  'Model Portrait',
  'Beauty Texture',
  'Abstract Background',
  'Campaign Gallery',
  'Category Thumbnail',
]

const U = (id, slug, author, handle) => ({
  provider: 'Unsplash',
  src: `https://images.unsplash.com/photo-${id}`,
  page: `https://unsplash.com/photos/${slug}`,
  author,
  profile: `https://unsplash.com/@${handle}`,
  license: 'Unsplash License',
  licenseUrl: 'https://unsplash.com/license',
})
const P = (id, handle, name) => ({
  provider: 'Pexels',
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`,
  page: `https://www.pexels.com/photo/${id}/`,
  author: name ?? `@${handle}`,
  profile: `https://www.pexels.com/@${handle}`,
  license: 'Pexels License',
  licenseUrl: 'https://www.pexels.com/license/',
})

/**
 * 사진 한 장으로 셰이드별 제품 사진 항목을 만듦
 * 케이스와 배경은 원본 그대로 두고 내용물 색만 셰이드 색(hex)으로 바꿈 → scripts/shade-tools.mjs
 */
const shadeSet = (base, { material, area, contrast, label }, shades) =>
  Object.entries(shades).map(([id, [name, hex]]) => ({
    folder: 'products', category: 'Product Photography', pages: ['Home', 'Product Detail'], width: 5000,
    ...base,
    name: `${base.name}-${id}`,
    cache: base.name,
    slot: `${base.slot} · ${name}`,
    alt: `${label} ${name} 컬러, ${base.alt}`,
    shade: { hex, material, area, contrast },
    caution: 'M·A·C 상표가 보이는 실제 제품 사진 · 내용물 색은 셰이드에 맞춰 보정',
  }))

// Pinterest에서 저장한 파일. 원본은 .image-cache/<name>.jpg 에만 있고 작가·라이선스는 확인되지 않음
const PINTEREST = {
  provider: 'Pinterest',
  src: null,
  page: null,
  author: '미확인',
  profile: null,
  license: '미확인',
  licenseUrl: null,
  caution: '원작자·라이선스 미확인',
}

/**
 * folder · name · category · presets(첫 번째가 기본) · pages · slot · alt · source · focal(선택)
 * flip: 좌우 반전 · saturate: 채도 배율 · hue: 색조 보정(도) — 브랜드 핑크·오렌지에 맞출 때만 사용
 * vividPink: 핑크 배경만 채도 배율 (제품 색은 유지)
 * vividKeep: vividPink를 적용하지 않을 영역(얼굴) · heroOnBlack: 인물 사진을 검은 히어로 배경에 이어 붙임
 * shade: shadeSet 참고 · studio: 제품을 오려 빨간 배경에 올림 · cache: 같은 원본을 여러 항목이 나눠 쓸 때의 원본 이름
 * extend.smoothTop: 인물 머리 위 배경만 부드럽게 늘림 (원본 높이 대비 비율)
 * extend: { top, left, bottom } 단색에 가까운 배경을 이어 붙여(위는 가장자리 색, 나머지는 거울) 여백을 넓힘 (원본 대비 비율, 반전 후·crop 전)
 * crop: 프리셋별 (반전 후 기준) 구도 직접 지정 { x, y, w } (원본 대비 비율) · width: 내려받을 원본 폭 (기본 2560)
 * focal: sharp 크롭 기준. 없으면 'attention'(시선 집중 영역 자동 감지)
 */
export const IMAGES = [
  // ───────── hero/ · Hero Campaign (페이지별 1장, 가로·세로 2종 크롭)
  { folder: 'hero', name: 'hero-home-glossy-glow', category: 'Hero Campaign', presets: ['hero-split'], pages: ['Home'], slot: '기사 커버 · Hero 예비 컷', alt: '젖은 듯 빛나는 핑크 아이섀도와 코랄 블러셔, 글로시한 입술을 한 모델의 얼굴 클로즈업', width: 3840, focal: 'centre', ...P(4691454, 'amiresel', 'Amir SeilSepour') },
  { folder: 'hero', name: 'hero-collection-glossy-lips', category: 'Hero Campaign', presets: ['hero-desktop', 'hero-mobile'], pages: ['Collection'], slot: 'Hero 배경', alt: '윤기 나는 글로스를 바른 입술 클로즈업', ...U('1666594171486-858f82f5b191', 'LrXd_-dgwbk', 'Michał Bińkiewicz', 'binkievitz') },
  { folder: 'hero', name: 'hero-editorial-pink-glitter-face', category: 'Hero Campaign', presets: ['hero-desktop', 'hero-mobile'], pages: ['Editorial'], slot: 'Cover story 풀스크린', alt: '어두운 배경, 얼굴 전체를 핑크 페인트로 덮고 은색 목걸이를 한 모델', ...U('1792695418164-226d8f6390e1', 'rLtI9xhA4KM', 'IRIS AVI', 'irisavi') },
  { folder: 'hero', name: 'hero-lab-violet-ring-light', focal: { 'hero-desktop': 'north' }, category: 'Hero Campaign', presets: ['hero-desktop', 'hero-mobile'], pages: ['Beauty Lab'], slot: 'Hero 배경', alt: '보라색 원형 조명 앞에 앉은 모델', ...U('1714409847432-fcdbe166e6ba', 'RXKNSPLrYFk', 'NIKITA SHIROKOV', 'shirokov') },
  { folder: 'hero', name: 'hero-about-pink-eye-mesh', category: 'Hero Campaign', presets: ['hero-desktop', 'hero-mobile'], pages: ['About'], slot: 'Hero · Campaign 풀블리드', alt: '회색 메시 천으로 얼굴 아래를 가린 채 핑크 아이 메이크업을 드러낸 모델', ...U('1619749623747-c256b910961a', 'QkFz4YmMpT0', 'Yash mevawala', 'yash_mevawala') },

  // ───────── hero/ · Brand Visual
  { folder: 'hero', name: 'brand-intro-violet-portrait', category: 'Brand Visual', presets: ['portrait'], pages: ['Home'], slot: 'Brand intro 겹침 이미지', alt: '보라색 배경 앞, 짧은 머리의 모델이 손으로 머리를 쓸어 올리는 모습', ...U('1587506203809-93913996383d', '1uXhZoXSRFQ', 'Lera Kogan', 'newyork_creator') },
  { folder: 'hero', name: 'brand-statement-silver-eye', category: 'Brand Visual', presets: ['wide', 'portrait'], pages: ['Home', 'About'], slot: 'Brand statement 배경 · About 철학', alt: '눈가에 은색 글리터를 얹고 정면을 응시하는 모델', ...U('1742852720734-a45001692f45', 'k6lG2844f7M', 'DIEGO SÁNCHEZ', 'ediegosanchez') },
  { folder: 'hero', name: 'brand-chrome-lips', category: 'Brand Visual', presets: ['portrait'], pages: ['About'], slot: '브랜드 무드 컷', alt: '은색 립과 반지, 진주 장식을 한 모델이 손을 입가에 댄 모습', ...U('1770777352282-2e1c5a5bdd01', 'pgtdFFcdYuE', 'Ben Iwara', '1hundredimages') },

  // ───────── products/ · Product Photography (브랜드 로고 없는 컷 위주, 제품 메인/호버)
  { folder: 'products', name: 'product-lipstick-red-stage', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '빨간 배경과 받침대 위에 선 빨간 립스틱', ...U('1626895872564-b691b6877b83', 'Yh9FrbN5Bts', 'Qasim Malick', 'qasimmalick') },
  { folder: 'products', name: 'product-lipstick-coral-trio', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '은색 케이스에 담긴 코럴·핑크 립스틱 세 개', ...U('1571646034647-52e6ea84b28c', 'mzstXkKH8DI', 'Marek Studzinski', 'jccards') },
  { folder: 'products', name: 'product-lipstick-blue-chrome', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '짙은 빨강 액체 위에 선 파란 케이스의 빨간 립스틱', ...U('1613255348289-1407e4f2f980', 'LztiG1kL8GQ', 'Nathan Powers', 'nathanspowers') },
  { folder: 'products', name: 'product-lipstick-pink-silver', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '회색 배경 위 은색 케이스의 코럴 립스틱', ...U('1773372238316-5f080152bcf1', 'n6952gZMtdI', 'Jen Vazquez', 'jenvazquezmedia') },
  { folder: 'products', name: 'product-lipstick-yellow-stage', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '노란 배경, 검은 큐브 위에 선 빨간 립스틱', ...U('1696255725069-0d7c0ba07f2c', 'NtqnxFhytGk', 'Traci Milimo', 'milimo_media') },
  { folder: 'products', name: 'product-lipstick-red-row', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 호버·갤러리', alt: '반사되는 바닥 위에 늘어선 빨간 립스틱들', ...U('1645961359170-c01fa306aa6b', 'qJTqZFjL95c', 'Mehmet Ali Turan', 'mehmetalituran') },
  { folder: 'products', name: 'product-gloss-wand-magenta', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '마젠타 배경 위에 놓인 핑크 튜브', ...P('3373717', 'shiny-diamond', 'Shiny Diamond') },
  { folder: 'products', name: 'product-serum-pink-bottle', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '연핑크 배경, 스포이트가 달린 투명 핑크 세럼 병', ...U('1676839574523-54ad8dbaf5b7', '87UiYDcK3_I', 'Marina Zaharkina', 'minton') },
  { folder: 'products', name: 'product-cream-tube-white', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '연분홍 벽 앞 선반에 세워진 흰색 무지 튜브', ...U('1714479140002-62d1824fffb5', 'GxJ2vyVZZGI', 'Point Normal', 'normals') },
  { folder: 'products', name: 'product-powder-orange-brush', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '흩뿌려진 코럴 파우더 위의 메이크업 브러시', ...U('1757990939518-61d786ea1684', 'BuPHrr4rbR0', 'Denisa Rama', 'denirama') },
  { folder: 'products', name: 'product-powder-pink-brush', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '흰 배경, 핑크 파우더 용기와 브러시', ...U('1503236823255-94609f598e71', 'mVdzV_HTyH4', 'Joanna Kosinska', 'joannakosinska') },
  { folder: 'products', name: 'product-blush-pressed-broken', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 호버·갤러리', alt: '깨진 로즈 블러셔 팬 클로즈업', ...U('1609126785261-f3d484e75a31', 'o1AnxGd6QHI', 'melanfolia', 'melanfolia') },
  { folder: 'products', name: 'product-palette-neon', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '빨강·노랑·파랑 네온 아이섀도 팔레트', ...U('1581273154768-0a9a16887d2a', '_Y3IuVbPpmU', 'Alexander Grey', 'sharonmccutcheon') },
  { folder: 'products', name: 'product-pigment-shimmer', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 호버·갤러리', alt: '쉬머 아이섀도 팬 매크로', ...U('1533562389935-457b1ae48a39', 'l3fh8RDxCvA', 'Siora Photography', 'siora18') },
  { folder: 'products', name: 'product-mascara-magenta', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '마젠타 배경 위에 놓인 핑크 마스카라와 브러시', hue: 10, ...P('3373728', 'shiny-diamond', 'Shiny Diamond') },
  { folder: 'products', name: 'product-mascara-yellow', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '노란 배경 위 노란 마스카라', ...P('3373722', 'shiny-diamond', 'Shiny Diamond') },
  { folder: 'products', name: 'product-mascara-cyan', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '하늘색 배경 위 파란 마스카라', ...P('3373731', 'shiny-diamond', 'Shiny Diamond') },
  { folder: 'products', name: 'product-mascara-pink-tube', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 호버·갤러리', alt: '진분홍 배경 위에 비스듬히 놓인 핑크 마스카라', ...P('3373725', 'shiny-diamond', 'Shiny Diamond') },
  { folder: 'products', name: 'product-liner-color-trio', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '노란 배경 위 컬러 아이라이너 세 자루와 파우치', ...P('3373742', 'shiny-diamond', 'Shiny Diamond') },
  { folder: 'products', name: 'product-palette-pastel', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '파스텔 컬러 아이섀도 팔레트', ...P('13534390', 'fotios-photos', 'Lisa Fotios') },
  { folder: 'products', name: 'product-shadow-pans', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 호버·갤러리', alt: '흰 바탕 위 로즈 브라운 섀도 팬', ...P('8776806', 'ron-lach', 'Ron Lach') },
  { folder: 'products', name: 'product-nail-orange-trio', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '흰 배경 위 핑크·오렌지·레드 매니큐어 세 병', ...U('1667242196587-33f541537cc6', 'LiUUlnsqwxY', 'Maria Lupan', 'luandmario') },
  { folder: 'products', name: 'product-nail-pink-bottle', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '흰 바탕에 놓인 연핑크 매니큐어 한 병', ...U('1544816135-b44f18b3c5d6', 'sggvubXCOQ0', 'Kelly Sikkema', 'kellysikkema') },
  { folder: 'products', name: 'product-nail-violet-spill', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '쏟아진 보라·올리브 에나멜과 매니큐어 병', ...U('1636019411480-58321fcb11ce', '2O0TgnpH6_4', 'Maria Lupan', 'luandmario') },
  // STEP 03 보충 (로고 노출 6장 제외 후 대체 · NAIL/FACE 보강)
  { folder: 'products', name: 'product-gloss-pink-wave', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '핑크 곡면 배경 앞에 세운 누드 립글로스', ...P('17806623', 'neneqo-fotografo-574087123', 'Neneqo Fotógrafo') },
  { folder: 'products', name: 'product-lipstick-scatter-pink', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '연핑크 바탕 위에 흩어 놓은 립스틱과 투명 캡', ...P('7256139', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-lipstick-nude-trio', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 메인', alt: '흰 배경 위 브라운·코럴·핑크 립스틱 세 개', ...P('7256093', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-lip-liner-set', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'LIP 제품 호버·갤러리', alt: '연핑크 바탕 위 립 라이너와 립스틱 두 개', ...P('7256136', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-liquid-liner-violet', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'EYE 제품 메인', alt: '보라 배경에 세운 코럴 컬러 리퀴드 라이너', ...P('16695682', 'noemiji', 'Noemí Jiménez') },
  { folder: 'products', name: 'product-face-powder-crushed', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 호버·갤러리', alt: '살구색 바탕 위로 부서진 핑크 파우더', ...P('7256074', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-blush-jar-red', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '크림색 바탕 모서리의 붉은 블러셔 용기', ...P('5908363', 'content-prod-co', 'Mike Murray') },
  { folder: 'products', name: 'product-compact-pink', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '연핑크 바탕 위 쉬머 파우더 콤팩트', ...P('7256135', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-compact-duo-sponge', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '베이지 바탕 위 파우더 콤팩트 두 개와 퍼프', ...P('7256153', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-compact-orange', category: 'Product Photography', presets: ['product'], saturate: 1.25, pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '오렌지 배경 위 거울이 열린 파우더 콤팩트', ...P('16212410', 'gstudio', 'Georgie Devlin') },
  { folder: 'products', name: 'product-bottle-white-pink', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '핑크 배경에 세운 흰색 무지 보틀', ...P('8533228', 'anna-nekrashevich', 'Hanna Pad') },
  { folder: 'products', name: 'product-pigment-pots', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 호버·갤러리', alt: '크림 바탕 위 붉은 크림 블러셔 팟 세 개', ...P('8128071', 'ron-lach', 'Ron Lach') },
  { folder: 'products', name: 'product-foundation-set', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'FACE 제품 메인', alt: '살구색 바탕 위 파운데이션·컨실러·퍼프', ...P('7256108', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-nail-pastel-pour', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '회색 바탕 위 민트·핑크·코럴 에나멜이 솟아오른 세 병', ...P('7256116', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-nail-lilac-pour', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 호버·갤러리', alt: '라일락 에나멜이 흘러넘치는 두 병', ...P('7256114', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-nail-pastel-spill', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 호버·갤러리', alt: '쓰러진 세 병에서 흘러나온 파스텔 에나멜', ...P('7256103', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-nail-pastel-trio', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '회색 바탕 위 흰 캡의 민트·핑크·코럴 매니큐어', ...P('7256105', 'ds-stories', 'DS stories') },
  { folder: 'products', name: 'product-nail-black-drip', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '받침대 아래로 빨간 에나멜이 흘러내리는 검은 병', ...P('12684691', 'laurissa-booyse-253087907', 'Laurissa Booyse') },
  { folder: 'products', name: 'product-nail-black-duo', category: 'Product Photography', presets: ['product'], pages: ['Collection', 'Product Detail'], slot: 'NAIL 제품 메인', alt: '흰 큐브 위 브러시가 열린 검은 매니큐어 병', ...P('15850945', 'iryna-velychko-475057090', 'Iryna Velychko') },
  { folder: 'products', name: 'product-glass-neon-grid', category: 'Product Photography', presets: ['product', 'wide'], pages: ['Product Detail', 'Beauty Lab'], slot: '패키지 디테일 · Lab 결과 배경', alt: '네온 격자 앞의 투명 유리 오브제', ...U('1780724079742-2e1a04efb10d', 'aMmQ0H6d08I', 'Logan Voss', 'loganvoss') },

  // ───────── editorial/ · Makeup Editorial (기사 커버·본문)
  { folder: 'editorial', name: 'editorial-pink-eye-closeup', category: 'Makeup Editorial', presets: ['portrait', 'landscape'], pages: ['Editorial', 'Editorial Detail', 'Home'], slot: '기사 커버', alt: '눈가에 핑크 섀도를 넓게 펴 바르고 손끝을 눈썹에 댄 모델의 얼굴 클로즈업', ...U('1592574083647-6d7c37d81535', 'zCKYGTSOU-s', 'Amir Seilsepour', 'amiresel') },
  { folder: 'editorial', name: 'editorial-rainbow-eye-macro', category: 'Makeup Editorial', presets: ['portrait', 'landscape'], pages: ['Editorial', 'Editorial Detail', 'Home'], slot: '기사 커버', alt: '초록·주황·파랑 레인보우 아이섀도 클로즈업', ...U('1603300382284-72ddf4985216', 'ea1zOH3ftTE', 'jessie koranteng', 'kojo_jessie') },
  { folder: 'editorial', name: 'editorial-graphic-face-paint', category: 'Makeup Editorial', presets: ['portrait', 'landscape'], pages: ['Editorial', 'Editorial Detail', 'Home'], slot: '기사 커버', alt: '얼굴 위로 컬러 라인을 그래픽처럼 그린 옆모습', ...U('1751222364426-f76eaf7bbd89', 'RfbWsx8nynk', 'IRIS AVI', 'irisavi') },
  { folder: 'editorial', name: 'editorial-neon-galaxy-face', category: 'Makeup Editorial', presets: ['portrait', 'landscape'], pages: ['Editorial', 'Editorial Detail', 'Home'], slot: '기사 커버', alt: '보라·파랑 글리터를 얼굴에 흩뿌린 네온 조명 컷', ...U('1585732436715-4c25f4ba85f5', 'e4uXd7vMoxU', 'Mukul Kumar', 'eyesofmuk') },
  { folder: 'editorial', name: 'editorial-orange-slice-yellow', category: 'Makeup Editorial', presets: ['portrait'], pages: ['Editorial Detail'], slot: '본문 image 블록', alt: '노란 배경, 오렌지 슬라이스로 입을 가린 모델', ...U('1578518496391-99bc1530a2c7', '4CpD9MmCA7A', 'Apostolos Vamvouras', 'apostolosv') },
  { folder: 'editorial', name: 'editorial-orange-eye-macro', category: 'Makeup Editorial', presets: ['landscape', 'square'], pages: ['Editorial Detail'], slot: '본문 imagePair', alt: '핑크와 골드 아이섀도를 한 눈가 매크로', ...U('1551392505-f4056032826e', 'ajM1jHa0dlg', 'yunona uritsky', 'yunona_uritsky') },
  { folder: 'editorial', name: 'editorial-neon-yellow-liner', category: 'Makeup Editorial', presets: ['landscape', 'portrait'], pages: ['Editorial', 'Editorial Detail'], slot: '기사 커버', alt: '청록 머리장식, 네온 옐로 아이섀도와 빨간 립', ...U('1791296528988-8c435879dd26', 'CubUD0CtoLs', 'Sima Koocheki', 'sima_koocheki') },
  { folder: 'editorial', name: 'editorial-graphic-dots', category: 'Makeup Editorial', presets: ['landscape', 'portrait'], pages: ['Editorial', 'Editorial Detail'], slot: '기사 커버', alt: '얼굴에 검은 도트를 찍고 검은 립을 바른 그래픽 메이크업', ...U('1791294889527-ad954a77f1f6', '-Jcah0DKyqE', 'Sima Koocheki', 'sima_koocheki') },
  { folder: 'editorial', name: 'editorial-blue-glitter-eye', category: 'Makeup Editorial', presets: ['landscape', 'portrait'], pages: ['Editorial Detail'], slot: '본문 image 블록', alt: '하늘색 배경, 눈가에 파란 글리터를 붙인 모델', ...U('1779400882496-f460064b87ed', 'uBFSAiw-LB8', 'ola szkolda', 'olaszkolda') },
  { folder: 'editorial', name: 'editorial-pink-graphic-eye', category: 'Makeup Editorial', presets: ['portrait', 'square'], pages: ['Editorial Detail'], slot: '본문 imagePair', alt: '눈 아래 핑크 삼각형 그래픽 라인을 그린 모델', ...U('1644775759257-c3a07ed2b568', 'ED6SbGHnSgI', 'Alexa Portoraro', 'atlasalexa') },
  { folder: 'editorial', name: 'editorial-blue-orange-eye', category: 'Makeup Editorial', presets: ['portrait'], pages: ['Editorial Detail'], slot: 'Next story 풀폭 푸터', alt: '검은 배경, 파랑·주황 컬러 아이 메이크업과 검은 터틀넥', ...U('1765334666990-1bf2ce733864', 'Xbq3WU0vwHE', 'Good Faces', 'goodfacesagency') },
  { folder: 'editorial', name: 'editorial-silver-jewel-eye', category: 'Makeup Editorial', presets: ['portrait', 'square'], pages: ['Editorial Detail', 'Beauty Lab'], slot: '본문 · Chrome Eye 룩', alt: '눈가에 은색 페인트와 주얼을 얹은 모델', ...U('1648249757691-134658c56dfa', 'kW2TCB6pkxY', 'Shane Devlin', 'tintedprism') },
  { folder: 'editorial', name: 'editorial-color-wash-eye', category: 'Makeup Editorial', presets: ['portrait'], pages: ['Editorial Detail'], slot: '본문 image 블록', alt: '핑크·블루 컬러 아이 메이크업에 핑크 립, 푸른 빛이 번진 얼굴 클로즈업', ...U('1631248622332-3c49488a8d2f', 'kwoAigKnlfo', 'Chalo Garcia', 'photosbychalo') },

  // ───────── models/ · Model Portrait + Campaign Gallery
  { folder: 'models', name: 'model-glitter-crown', category: 'Model Portrait', presets: ['tall', 'square'], pages: ['Beauty Lab'], slot: '얼굴 클로즈업 (Lab 결과)', alt: '머리와 손에 핑크 글리터를 뒤덮은 모델이 얼굴 가까이 손을 댄 모습', ...U('1763672152082-8d50549732e5', 'zhGOQj5dUcQ', 'IRIS AVI', 'irisavi') },
  { folder: 'models', name: 'model-rose-eye-studio', category: 'Model Portrait', presets: ['tall', 'square'], pages: ['Beauty Lab'], slot: '얼굴 클로즈업 (Lab 결과)', alt: '로즈 핑크 아이 메이크업을 하고 턱에 손을 괸 모델', ...U('1648249969490-44f3052a3721', 'NNScqi_QYYU', 'Shane Devlin', 'tintedprism') },
  { folder: 'models', name: 'model-pink-face-glow', category: 'Model Portrait', presets: ['tall'], pages: ['Beauty Lab'], slot: 'Y2K Gloss 룩', alt: '어두운 배경, 핑크·보라 페인트와 금속 머리장식을 한 모델', ...U('1792695433478-48db3d6bceae', 'UGRX1VWu4CM', 'IRIS AVI', 'irisavi') },
  { folder: 'models', name: 'model-green-glitter-lips', category: 'Model Portrait', presets: ['tall'], pages: ['Beauty Lab'], slot: 'Heat Flush 룩', alt: '입술에 초록 글리터를 얹은 모델', ...U('1676484461169-f98e9cd9681f', 'VjLGLijAGGE', 'Niaz Ahmed', 'nyaaaz') },
  { folder: 'models', name: 'model-blue-body-paint', category: 'Model Portrait', presets: ['tall'], pages: ['Beauty Lab'], slot: 'Chrome Eye 룩', alt: '짙은 파란 글리터 메이크업과 반짝이는 눈가', ...U('1766879240364-d135fe50126e', 'D7wZ5sUJrDI', 'IRIS AVI', 'irisavi') },
  { folder: 'models', name: 'model-yellow-knit', category: 'Model Portrait', presets: ['tall'], pages: ['Beauty Lab'], slot: 'Clean Wet 룩', alt: '노란 니트를 입고 흰 아이라이너를 그린 모델', ...U('1585408641691-2500a721af54', '9RFGGbPp7pk', 'marcus pobee', 'marcuspobee') },
  { folder: 'models', name: 'model-pink-wind-hair', category: 'Campaign Gallery', presets: ['tall'], pages: ['Editorial'], slot: '룩북 가로 스크롤', alt: '핑크 배경, 바람에 머리카락이 흩날리는 핑크 렌즈 안경을 쓴 모델', ...U('1586907835000-f692bbd4c9e0', 'HEvQ8P4eqlg', 'Ayo Ogunseinde', 'armedshutter') },
  { folder: 'models', name: 'model-lilac-fur', category: 'Campaign Gallery', presets: ['tall'], pages: ['Home', 'Editorial'], slot: '룩북 가로 스크롤', alt: '라일락 인조 퍼 코트를 입은 모델', ...U('1779099979994-dbea2d038df8', 'UJhsi7K59rg', 'ola szkolda', 'olaszkolda') },
  { folder: 'models', name: 'model-glitter-red-lips', category: 'Campaign Gallery', presets: ['tall'], pages: ['Home', 'Editorial'], slot: '룩북 가로 스크롤', alt: '눈가와 볼에 청록 글리터를 얹고 빨간 립을 바른 모델', ...U('1659827862024-cb529b5b2765', 'cmaG89fZ-wE', 'Creativefred', 'creativefred') },
  { folder: 'models', name: 'model-hood-color-liner', category: 'Campaign Gallery', presets: ['tall'], pages: ['Home', 'Editorial'], slot: '룩북 가로 스크롤', alt: '검은 비니를 쓰고 컬러 아이섀도를 한 모델', ...U('1765334667131-b3d17943ab36', '2MYIAURCy-A', 'Good Faces', 'goodfacesagency') },
  { folder: 'models', name: 'model-violet-hair', category: 'Campaign Gallery', presets: ['tall'], pages: ['Home', 'Editorial'], slot: '룩북 가로 스크롤', alt: '보라색 머리에 하트 프린트 탑을 입은 모델', ...U('1558499720-bbfaebeeea9e', 'KTPCvUr4o7M', 'Jonnelle Yankovich', 'jey_photography') },
  { folder: 'models', name: 'model-pink-wig-flowers', category: 'Campaign Gallery', presets: ['tall'], pages: ['About'], slot: '캠페인 아카이브', alt: '꽃 장식과 핑크 가발, 밝은 옷차림으로 장난스럽게 포즈를 취한 모델', ...U('1751224934557-5b77faaeaaa6', 'K8A2x87URPI', 'IRIS AVI', 'irisavi') },
  { folder: 'models', name: 'model-red-room', category: 'Campaign Gallery', presets: ['tall'], pages: ['About'], slot: '캠페인 아카이브', alt: '빨간 배경, 데님 차림으로 은색 풍선 사이에 앉은 모델', ...U('1770045608507-09a06ea8b2ed', 'JGWEVM4eA10', 'Brooke Balentine', 'brookebalentine') },

  // ───────── textures/ · Beauty Texture (매크로·스와치)
  { folder: 'textures', name: 'texture-red-gloss-liquid', category: 'Beauty Texture', presets: ['square'], pages: ['Product Detail', 'Beauty Lab'], slot: 'Gloss 피니시 매크로', alt: '광택이 흐르는 빨간 액체 클로즈업', ...U('1731079805752-24cb31ad2d05', 'TVmzv9bogDk', 'Irene Demetri', 'youandigraphics') },
  { folder: 'textures', name: 'texture-red-lipstick-smear', category: 'Beauty Texture', presets: ['square'], pages: ['Product Detail', 'Beauty Lab'], slot: 'Matte 피니시 매크로', alt: '빨간 립스틱을 넓게 펴 바른 질감', ...U('1677527123243-66c63feb2f14', 'huBJSRJmuvo', 'Madison Oren', 'artbyhybrid') },
  { folder: 'textures', name: 'texture-orange-lipstick-smear', category: 'Beauty Texture', presets: ['square'], pages: ['Product Detail', 'Beauty Lab'], slot: 'Cream 피니시 매크로', alt: '흰 바탕 위로 길게 문지른 오렌지 립스틱', ...U('1560129986-baba295cf72c', 'dlR-BNDWz3g', 'Igor Rand', 'igorrand') },
  { folder: 'textures', name: 'texture-lip-swatch-pink', category: 'Beauty Texture', presets: ['square', 'landscape'], pages: ['Product Detail'], slot: '셰이드 스와치', alt: '브라운·피치·핑크·레드 립 스와치 네 줄', ...U('1631214499500-2e34edcaccfe', 'crSkE1CKQL0', 'Ashley Piszek', 'missswiss') },
  { folder: 'textures', name: 'texture-cream-swatch-duo', category: 'Beauty Texture', presets: ['square'], pages: ['Product Detail'], slot: '셰이드 스와치', alt: '흰 바탕 위 누드·레드 크림 스와치', ...U('1716287384717-972e03bf4179', 'ZmLnJlaAN7o', 'Vlada Guzeva', 'vladllenka') },
  { folder: 'textures', name: 'texture-red-swatch-skin', category: 'Beauty Texture', presets: ['square'], pages: ['Product Detail'], slot: '피부 위 스와치', alt: '손등에 그은 빨간 립 스와치', ...U('1712636999328-c4c62638b6d0', 'rktHjYyQpvU', 'Alex Gallegos', 'alexgallegos') },
  { folder: 'textures', name: 'texture-glitter-lip', category: 'Beauty Texture', presets: ['square', 'portrait'], pages: ['Product Detail', 'Beauty Lab'], slot: 'Glitter 피니시 매크로', alt: '반짝이는 글리터 글로스를 바른 입술 매크로', ...U('1758605456769-7f3d0939f623', 'L6QQGJmHtsY', 'Klara Kulikova', 'kkalerry') },
  { folder: 'textures', name: 'texture-pink-liquid-marble', category: 'Beauty Texture', presets: ['square'], pages: ['Home', 'Beauty Lab'], slot: '텍스처 갤러리', alt: '핑크와 흰색이 섞여 흐르는 리퀴드 마블', ...U('1583444135062-dea437529fca', 'u2RlwQc1qiQ', 'Pawel Czerwinski', 'pawel_czerwinski') },
  { folder: 'textures', name: 'texture-orange-ink-cloud', category: 'Beauty Texture', presets: ['square'], pages: ['Home', 'Beauty Lab'], slot: '텍스처 갤러리', alt: '물속에 번지는 코럴 잉크 구름', ...U('1620503234111-7009b95ac5d1', 'sXESiqE2gN0', 'Pawel Czerwinski', 'pawel_czerwinski') },
  { folder: 'textures', name: 'texture-chrome-iridescent', category: 'Beauty Texture', presets: ['square'], pages: ['Beauty Lab'], slot: 'Chrome 피니시 매크로', alt: '무지갯빛이 도는 크롬 표면', ...U('1636690598773-c50645a47aeb', 'ZNkiEWL02mI', 'vackground.com', 'vackground') },
  { folder: 'textures', name: 'texture-chrome-flow', category: 'Beauty Texture', presets: ['square', 'wide'], pages: ['Beauty Lab', 'Product Detail'], slot: 'Chrome 피니시 매크로', alt: '빛을 반사하며 소용돌이치는 은색 금속 액체', ...U('1759179075749-7fa29f2a1c7b', 'UkBfj-Ju9Wk', 'Logan Voss', 'loganvoss') },
  { folder: 'textures', name: 'texture-silver-glitter', category: 'Beauty Texture', presets: ['square'], pages: ['Beauty Lab'], slot: 'Shimmer 피니시 매크로', alt: '미세한 은색 입자가 반짝이는 글리터 표면', ...U('1580243117731-a108c2953e2c', '_EzTds6Fo44', 'Pierre Bamin', 'bamin') },
  { folder: 'textures', name: 'texture-pink-iridescent-glitter', category: 'Beauty Texture', presets: ['square'], pages: ['Beauty Lab'], slot: 'Glitter 피니시 매크로', alt: '핑크·보라 빛이 번지는 홀로그램 글리터 보케', ...U('1616000315178-317bbc76ea71', 'dhYpO4DVEcc', 'Nechama Lock', 'nechamalock') },
  { folder: 'textures', name: 'texture-gold-glitter', category: 'Beauty Texture', presets: ['square'], pages: ['Beauty Lab'], slot: 'Metallic 피니시 매크로', alt: '촘촘하게 반짝이는 골드 글리터', ...U('1775534792598-1077300cc02a', 'aFDFo1scc-s', 'Diseñador 2026', 'gabita34') },

  // ───────── backgrounds/ · Abstract Background
  { folder: 'backgrounds', name: 'bg-chrome-black', category: 'Abstract Background', presets: ['wide'], pages: ['Home', 'About'], slot: '다크 섹션 배경 · Footer 위', alt: '', decorative: true, ...U('1764258906061-90d80be359a2', 'Tvl0vDC_eUg', 'Logan Voss', 'loganvoss') },
  { folder: 'backgrounds', name: 'bg-chrome-glass-ribbon', category: 'Abstract Background', presets: ['wide'], pages: ['Collection'], slot: 'Liquid Metal 컬렉션 배너', alt: '', decorative: true, ...U('1678782307359-064ba12b45ba', '3Zh7XStV8uc', 'Dirty barn', 'dirtybarn') },
  { folder: 'backgrounds', name: 'bg-pink-cyan-wave', category: 'Abstract Background', presets: ['wide'], pages: ['Beauty Lab'], slot: 'Lab 패널 배경', alt: '', decorative: true, ...U('1636690513351-0af1763f6237', 'agUC-v_D1iI', 'vackground.com', 'vackground') },
  { folder: 'backgrounds', name: 'bg-iridescent-petal', category: 'Abstract Background', presets: ['wide'], pages: ['Editorial'], slot: '섹션 전환 배경', alt: '', decorative: true, ...U('1721030019872-8fc1912887a1', 'KtEx7LYscXM', 'Yue Ma', 'eternalzard') },
  { folder: 'backgrounds', name: 'bg-pink-gradient', category: 'Abstract Background', presets: ['wide'], pages: ['Home', 'Collection'], slot: '소프트 핑크 섹션 배경', alt: '', decorative: true, ...U('1755076539245-42614526d518', 'nPpQprSfKUI', 'Yue Ma', 'eternalzard') },
  { folder: 'backgrounds', name: 'bg-pink-silk-blur', category: 'Abstract Background', presets: ['wide'], pages: ['Product Detail'], slot: 'Texture & how to wear 배경', alt: '', decorative: true, ...U('1614283442134-5c7e667b3b55', 'np9y2RMA8_U', 'Solen Feyissa', 'solenfeyissa') },
  { folder: 'backgrounds', name: 'bg-pink-arch-stage', category: 'Abstract Background', presets: ['wide', 'portrait'], pages: ['Collection'], slot: '컬렉션 스토리 셀 배경', alt: '', decorative: true, ...U('1664959784227-aa7178f85b20', 'FhKp4Y3Sh6U', 'Allison Saeng', 'allisonsaeng') },
  { folder: 'backgrounds', name: 'bg-orange-bubbles', category: 'Abstract Background', presets: ['wide'], pages: ['Collection'], slot: 'Heat Wave 컬렉션 배너', alt: '', decorative: true, ...U('1518842013791-b874be246c34', '4_hFxTsmaO4', 'Sharon Pittaway', 'sharonp') },
  { folder: 'backgrounds', name: 'bg-orange-liquid', category: 'Abstract Background', presets: ['wide'], pages: ['Home'], slot: '오렌지 섹션 배경', alt: '', decorative: true, hue: -14, ...U('1613216512748-39895e7e9675', 'Hk-YgKzxYhY', 'FlyD', 'flyd2069') },
  { folder: 'backgrounds', name: 'bg-violet-gold-glass', category: 'Abstract Background', presets: ['wide'], pages: ['Collection'], slot: 'Pink Noise 컬렉션 배너', alt: '', decorative: true, ...U('1633855776401-2332a1aaf22c', 'JbmpWY41rLg', 'Ferhat Deniz Fors', 'ferhat') },

  // ───────── collections/ · 컬렉션 커버(Campaign Gallery) + Category Thumbnail
  { folder: 'collections', name: 'collection-chrome-lacquer', category: 'Campaign Gallery', presets: ['portrait', 'wide'], pages: ['Home', 'Collection'], slot: 'Chrome Lacquer 커버', alt: '공중에 뭉쳐 흘러내리는 푸른빛 크롬 액체', ...U('1759047770373-ac478dcc2d3c', 'ES-a9gkP6kM', 'Nigel Hoare', 'dementedpixel') },
  { folder: 'collections', name: 'collection-heat-wave', category: 'Campaign Gallery', presets: ['portrait', 'wide', 'tall'], pages: ['Collection'], slot: 'Heat Wave 커버', alt: '빨간 니트를 입고 오렌지 조각으로 눈을 가린 모델', ...U('1540331547168-8b63109225b7', '8A7fD6Y5VF8', 'Noah Buscher', 'noahbuscher') },
  { folder: 'collections', name: 'collection-pink-noise', category: 'Campaign Gallery', presets: ['portrait', 'wide'], pages: ['Home', 'Collection'], slot: 'Pink Noise 커버', alt: '꽃 머리장식과 핑크 페인트로 얼굴을 꾸민 모델', ...U('1768251708485-a5225b02f698', 'OI8m1KhKyJg', 'IRIS AVI', 'irisavi') },
  { folder: 'collections', name: 'collection-liquid-metal', category: 'Campaign Gallery', presets: ['portrait', 'wide'], pages: ['Home', 'Collection'], slot: 'Liquid Metal 커버', alt: '물결치는 크롬 금속 패턴', ...U('1784784760818-a014040d9003', 'SNzm6GXVdz0', 'Rick Rothenberg', 'rick_rothenberg') },
  { folder: 'collections', name: 'category-lip', category: 'Category Thumbnail', presets: ['thumb'], pages: ['Collection', 'Home'], slot: 'LIP 카테고리 버튼', alt: '핑크 립을 바른 입술 클로즈업', ...U('1498706045548-6239e299361c', '9pzoT_1nIZU', 'ian dooley', 'sadswim') },
  { folder: 'collections', name: 'category-eye', category: 'Category Thumbnail', presets: ['thumb'], pages: ['Collection', 'Home'], slot: 'EYE 카테고리 버튼', alt: '파랑·초록·보라 원형 아이섀도 팔레트', ...U('1580561650691-6562b4787600', 'lc6HTOXCnIg', 'Alexander Grey', 'sharonmccutcheon') },
  { folder: 'collections', name: 'category-face', category: 'Category Thumbnail', presets: ['thumb'], pages: ['Collection', 'Home'], slot: 'FACE 카테고리 버튼', alt: '흰 바탕 위 로즈 블러셔 팬들', ...U('1626448636205-730cb7b39432', 'od6LOy1ZyI4', 'melanfolia', 'melanfolia') },
  { folder: 'collections', name: 'category-nail', category: 'Category Thumbnail', presets: ['thumb'], pages: ['Collection', 'Home'], slot: 'NAIL 카테고리 버튼', alt: '여러 색의 매니큐어 병', ...U('1667242197482-ffe672de74da', 'jzC0pvbXdN8', 'Maria Lupan', 'luandmario') },

  // ───────── 홈 비비드 컷
  { folder: 'editorial', name: 'editorial-hot-pink-wing-macro', category: 'Makeup Editorial', presets: ['landscape','portrait'], pages: ['Home','Editorial'], slot: '커버 스토리', alt: '눈꼬리를 날렵하게 뺀 핫핑크 섀도와 핑크 립 클로즈업', flip: true, crop: { landscape: { x: 0, y: 0.03, w: 1 } }, ...P(27521010, 'shahin-mren-92379627', 'Shahin Mren') },
  { folder: 'models', name: 'model-hot-pink-wing', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'Brand intro 서브', alt: '핫핑크 윙 아이라인과 핑크 립을 한 단발머리 모델', ...P(27521014, 'shahin-mren-92379627', 'Shahin Mren') },
  { folder: 'models', name: 'model-orange-sunlight', category: 'Model Portrait', presets: ['tall','portrait'], pages: ['Home'], slot: 'Brand intro 메인', alt: '오렌지 배경 앞, 볼에 동그란 햇빛이 비치는 핑크 셔츠 차림의 모델', ...P(8206820, 'shkrabaanthony', 'Antoni Shkraba') },
  { folder: 'models', name: 'model-red-vinyl-pink-earring', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: '트렌드', alt: '오렌지 배경 앞, 핫핑크 귀걸이를 하고 레드 비닐 재킷을 입에 문 모델', ...P(31650297, 'innamykytas', 'Inna Mykytas') },
  { folder: 'models', name: 'model-fuchsia-blazer', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: '트렌드', alt: '핑크 아이라인을 그리고 푸시아 재킷을 입은 단발머리 모델', saturate: 1.25, ...P(5775972, 'anntarazevich', 'Anna Tarazevich') },
  { folder: 'editorial', name: 'editorial-red-gloss-apply', category: 'Makeup Editorial', presets: ['tall'], pages: ['Home'], slot: '트렌드', alt: '오렌지 배경 앞, 입술에 레드 글로스를 바르는 클로즈업', ...P(33469398, 'twinkles_photos-414046518', 'Twinkles_Photos') },
  { folder: 'textures', name: 'texture-pink-gloss-lips', category: 'Beauty Texture', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '물기 어린 핑크 글로스를 바른 입술 매크로', ...P(12829921, 'julija-sileikaite-271243221', 'Julija Šileikaitė') },
  { folder: 'editorial', name: 'editorial-orange-lip-tint', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '오렌지 립 틴트를 바르는 입술 옆모습', focal: 'north', saturate: 1.15, ...P(32272839, 'evilin-silva-2101620640', 'Evilin silva') },
  { folder: 'products', name: 'product-brush-hot-pink', category: 'Product Photography', presets: ['product'], pages: ['Home'], slot: 'FACE 제품 메인', alt: '핫핑크 배경 앞에 세운 파우더 브러시', focal: 'south', ...P(7712447, 'mariacamila', 'Maria Camila Castaño') },
  { folder: 'textures', name: 'texture-pink-red-discs', category: 'Beauty Texture', presets: ['square'], pages: ['Home'], slot: '제품 호버', alt: '빛이 비치는 핑크·레드 투명 디스크 여러 장', ...U('1791442106152-50634d8ac160', 'h97UEoe3kqc', 'Willy the Wizard', 'willythewizard') },
  // MAC 리뉴얼: 실제 M·A·C 제품이 찍힌 무료 라이선스 사진 (공식몰 이미지는 사용하지 않음)
  ...shadeSet(
    { name: 'mac-lipstick-petals', presets: ['tall'], slot: 'M·A·Cximal', alt: '붉은 꽃잎 사이에 선 립스틱과 검은 뚜껑', crop: { tall: { x: 0.28, y: 0, w: 0.444 } }, ...U('1706821751436-d2684b6ca25d', '1PF9nc1KZ9k', 'Virginia Berbece', 'virginiaberbece') },
    { label: 'MAC 립스틱', material: 'lipstick', area: { points: [[1905, 420], [2110, 330], [2215, 420], [2225, 735], [2190, 790], [2060, 815], [1945, 790], [1915, 735]] } },
    { 'red-rock': ['Red Rock', '#AB1424'], 'lady-danger': ['Lady Danger', '#C8342A'], 'candy-yum-yum': ['Candy Yum-Yum', '#EC5697'], morange: ['Morange', '#E9513E'] },
  ),
  { folder: 'products', name: 'mac-lipstick-closeup', category: 'Product Photography', presets: ['square'], pages: ['Home', 'Product Detail'], slot: 'LIP 제품 호버', alt: 'MAC 레드 립스틱 클로즈업', crop: { square: { x: 0.2, y: 0, w: 0.666 } }, width: 5000, caution: 'M·A·C 상표가 보이는 실제 제품 사진', ...U('1706821750093-c32649b934ce', 'y6440BymShk', 'Virginia Berbece', 'virginiaberbece') },
  ...shadeSet(
    { name: 'mac-lipstick-diagonal', presets: ['product'], slot: 'Retro Matte', alt: '검정과 빨강 배경 위에 선 립스틱', crop: { product: { x: 0.13, y: 0, w: 0.4998 } }, ...U('1706821753638-70c7ddca341f', 'Dm8Wm8IgNDk', 'Virginia Berbece', 'virginiaberbece') },
    { label: 'MAC 립스틱', material: 'lipstick', area: { points: [[1470, 300], [1950, 300], [1940, 850], [1890, 930], [1720, 985], [1560, 940], [1500, 850]] } },
    { 'ruby-woo': ['Ruby Woo', '#AF0009'], dangerous: ['Dangerous', '#DD3D31'], 'all-fired-up': ['All Fired Up', '#DE0C56'], 'flat-out-fabulous': ['Flat Out Fabulous', '#C21E7C'] },
  ),
  ...shadeSet(
    { name: 'mac-powder-compact', presets: ['product'], slot: 'Studio Fix Powder', alt: '빨간 배경 위에 열어 둔 콤팩트', studio: { region: { left: 3576, top: 203, width: 998, height: 1331 }, scale: 1.5, outline: '<circle cx="453" cy="634" r="336"/><path d="M144,278 C165,205 330,170 590,170 C770,170 850,195 865,243 C740,262 620,270 500,278 C380,285 250,284 144,278Z"/><rect x="392" y="250" width="90" height="90"/><path d="M350,952 C400,976 500,976 560,954 L572,905 L350,905Z"/>' }, ...U('1602532381225-eec578361933', 'Q1y0UdZdNAI', '@nickelinanoel', 'nickelinanoel') },
    { label: 'MAC 파우더', material: 'pan', area: { ellipse: [680, 947, 389, 385] } },
    { nc15: ['NC15', '#DABB96'], nc20: ['NC20', '#CEA778'], n18: ['N18', '#D4AB87'] },
  ),
  { folder: 'products', name: 'mac-studio-fix-lid', category: 'Product Photography', presets: ['product'], pages: ['Home', 'Product Detail'], slot: 'FACE 제품 호버', alt: 'Studio Fix 로고가 보이는 MAC 콤팩트와 브러시', width: 5000, caution: 'M·A·C 상표가 보이는 실제 제품 사진', ...U('1637834700149-23d782334f8e', 'EsnIpeoIU1U', '@luwadlinbosman', 'luwadlinbosman') },
  ...shadeSet(
    { name: 'mac-foundation-studio', presets: ['square'], slot: 'Studio Fix Fluid', alt: '검은 배경과 빨간 파우치 앞에 세운 병', crop: { square: { x: 0.203, y: 0.3234, w: 0.224 } }, ...U('1616529484745-85f885b9889a', 'vOg8U-JK4Rw', '@zahrinlukman', 'zahrinlukman') },
    { label: 'MAC 파운데이션', material: 'liquid', area: { points: [[1335, 1758], [1815, 1758], [1815, 2420], [1335, 2420]] } },
    { nc15: ['NC15', '#DCC1A7'], nc25: ['NC25', '#DDB88A'], nc35: ['NC35', '#C18E64'] },
  ),
  ...shadeSet(
    { name: 'mac-skinfinish-pink', presets: ['square'], slot: 'Mineralize Skinfinish', alt: '빨간 배경 위에 열어 둔 마블 콤팩트', studio: { region: { left: 1911, top: 2049, width: 808, height: 808 }, scale: 1.5, gamma: 1.35, outline: '<circle cx="404" cy="441" r="271"/><path d="M115,130 C140,108 220,92 290,80 C350,74 480,74 540,80 C640,98 684,122 684,150 L682,186 C600,200 500,202 400,200 C280,200 170,190 115,168Z"/><path d="M302,690 L312,708 C370,724 440,724 478,708 L488,690Z"/>' }, ...U('1602532381225-eec578361933', 'Q1y0UdZdNAI', '@nickelinanoel', 'nickelinanoel') },
    { label: 'MAC 하이라이터', material: 'pan', contrast: 0.7, area: { ellipse: [600, 658, 280, 283] } },
    { 'soft-gentle': ['Soft & Gentle', '#E3BFB3'], 'global-glow': ['Global Glow', '#D69E79'], lightscapade: ['Lightscapade', '#F5E7CD'] },
  ),
  { folder: 'editorial', name: 'editorial-wet-pink-lips', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '물방울이 맺힌 피부와 글로시한 핑크 립', crop: { square: { x: 0.3, y: 0.56, w: 0.62 } }, ...P(15579990, 'mohammadrezababaei', 'Mohammadreza Babaei') },
  { folder: 'editorial', name: 'editorial-pink-lid-open', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '눈꼬리까지 올린 핫핑크 섀도 클로즈업', crop: { square: { x: 0.02, y: 0.03, w: 0.8 } }, ...P(15579991, 'mohammadrezababaei', 'Mohammadreza Babaei') },
  { folder: 'editorial', name: 'editorial-red-lip-black-wing', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '블랙 아이라인과 레드 립을 한 얼굴 클로즈업', crop: { square: { x: 0.36, y: 0.175, w: 0.64 } }, ...P(8005246, 'shvets-production', 'SHVETS production') },
  { folder: 'models', name: 'model-red-lip-duo', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'TREND 01', alt: '빨간 배경 앞에서 얼굴을 맞댄 레드 립 모델 두 명', saturate: 1.15, ...P(8005305, 'shvets-production', 'SHVETS production') },
  { folder: 'models', name: 'model-magenta-satin', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'TREND 02', alt: '분홍 새틴 리본을 묶고 마젠타 립을 바른 모델', vividPink: 1.7, vividKeep: [0.3, 0.2, 0.72, 0.66], ...U('1651607259369-0c94c289e0b7', 'A7bg7xS5m_0', 'Aurela Redenica', 'aureler') },
  { folder: 'models', name: 'model-wet-pink-lid', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'TREND 03', alt: '핫핑크 섀도에 물방울이 맺힌 피부 클로즈업', ...P(15579990, 'mohammadrezababaei', 'Mohammadreza Babaei') },
  { folder: 'hero', name: 'hero-red-lip-updo', category: 'Hero Campaign', presets: ['hero-cutout'], pages: ['Home'], slot: 'Hero 메인', alt: '올림머리에 레드 립을 바르고 턱에 손을 댄 모델', width: 3000, heroOnBlack: { top: 0.02, height: 0.72, black: 22, fade: 0.2, lip: [0.545, 0.425, 0.7, 0.5], canvas: 1.5 }, focal: 'right', ...P(22885538, 'ni-ch-n-1064095849', 'Ní Chần') },
  { folder: 'models', name: 'model-pink-lid-red-lip', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'Intro 보조', alt: '핑크 섀도를 눈두덩까지 바르고 턱에 손을 댄 모델', ...P(17022637, 'tatan-zuleta-454804389', 'Tatan Zuleta') },
  { folder: 'models', name: 'model-red-lip-pearl', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'TREND 02', alt: '레드 립에 진주 귀걸이를 한 모델', ...P(5034048, 'mark-john-ajero-3190879', 'Mark John Ajero') },
  { folder: 'editorial', name: 'editorial-mac-mirror', category: 'Makeup Editorial', presets: ['landscape', 'portrait'], pages: ['Home'], slot: '커버 스토리', alt: '머리에 수건을 두르고 거울 앞에서 MAC 레드 립스틱을 바르는 모델', width: 4000, caution: 'M·A·C 제품이 보이는 사진', ...U('1706821724724-228649ad1254', 'eiwS39Poteg', 'Virginia Berbece', 'virginiaberbece') },
  { folder: 'editorial', name: 'editorial-red-frame-gloss', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '빨간 안경을 쓰고 글로스 립을 바른 얼굴 클로즈업', ...P(9200268, 'kristina-polianskaia-2617447', 'Kristina Polianskaia') },
  { folder: 'editorial', name: 'editorial-mac-brushes', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: 'MAC 로고가 새겨진 검은 통에 꽂힌 메이크업 브러시', crop: { square: { x: 0.36, y: 0.14, w: 0.44 } }, width: 4000, caution: 'M·A·C 상표가 보이는 실제 제품 사진', ...U('1520173043194-dc6b2a237fee', 'xQSim-3LgCQ', '@rosarafael', 'rosarafael') },
  { folder: 'editorial', name: 'editorial-red-gloss-wing', category: 'Makeup Editorial', presets: ['square'], pages: ['Home'], slot: '기사 커버', alt: '블랙 아이라인과 윤기 나는 레드 립을 한 얼굴 클로즈업', ...P(12124499, 'anahita-mehrparvar-208340628', 'Anahita mehrparvar') },
  { folder: 'models', name: 'model-true-red-nails', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'TREND 01', alt: '레드 립과 레드 네일을 맞춘 긴 웨이브 머리 모델', ...P(19959538, 'noyami-170979394', 'Ноями Noyami') },
  { folder: 'models', name: 'model-golden-glow', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'Intro 메인', alt: '골드 섀도와 글로시한 립을 하고 눈을 감은 채 웃는 모델', ...P(12698451, 'aog-pixels-263452684', 'AOG PIXELS') },
  { folder: 'models', name: 'model-nude-gloss', category: 'Model Portrait', presets: ['tall'], pages: ['Home'], slot: 'TREND 03', alt: '블랙 히잡을 두르고 누드 글로스를 바른 모델', ...P(13186764, '7lat', 'Helmy Zairy') },
  { folder: 'backgrounds', name: 'bg-red-gloss-paint', category: 'Abstract Background', presets: ['wide'], pages: ['Home'], slot: 'Statement 배경', alt: '', decorative: true, hue: 5, ...U('1731079805752-24cb31ad2d05', 'TVmzv9bogDk', '@youandigraphics', 'youandigraphics') },
]
