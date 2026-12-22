/** 스타일 가이드 문서화용 토큰 메타데이터 (실제 값의 출처는 src/styles/tokens.css) */

export const PRIMITIVES = [
  { name: 'Hot Pink', token: '--gl-pink', hex: '#FF2D8D', role: 'Primary · 키 비주얼, 큰 제목', dark: false },
  { name: 'Electric Orange', token: '--gl-orange', hex: '#FF5B35', role: 'Primary · 호버, 임팩트 섹션', dark: false },
  { name: 'Chrome Silver', token: '--gl-chrome', hex: '#C8C8D0', role: 'Secondary · 배지, 장식, 다크 보조 텍스트', dark: false },
  { name: 'Deep Black', token: '--gl-black', hex: '#111111', role: 'Secondary · 텍스트, 다크 섹션', dark: true },
  { name: 'Pure White', token: '--gl-white', hex: '#FFFFFF', role: 'Secondary · 기본 배경', dark: false },
  { name: 'Soft Pink', token: '--gl-soft-pink', hex: '#FFD6E7', role: 'Support · 섹션 리듬', dark: false },
  { name: 'Light Gray', token: '--gl-light-gray', hex: '#F2F2F2', role: 'Support · 구획, 서피스', dark: false },
  { name: 'Pink Ink', token: '--gl-pink-ink', hex: '#D4006A', role: 'A11y · 흰 배경 위 작은 핑크 텍스트', dark: true },
  { name: 'Gray Ink', token: '--gl-gray-ink', hex: '#26262B', role: 'A11y · 흰 배경 위 보조 텍스트', dark: true },
  { name: 'Button Pink', token: '--gl-pink-button', hex: '#E0107A', role: 'A11y · 흰 글자 버튼 배경 (4.6:1)', dark: true },
] as const

export const SEMANTIC = [
  { group: 'Background', token: '--bg', tw: 'bg-bg', value: '#FFFFFF', use: '페이지·섹션 배경' },
  { group: 'Surface', token: '--surface', tw: 'bg-surface', value: '#F2F2F2', use: '카드 이미지 영역, 입력 배경' },
  { group: 'Text Primary', token: '--fg', tw: 'text-fg', value: '#111111', use: '제목, 본문' },
  { group: 'Text Secondary', token: '--fg-muted', tw: 'text-fg-muted', value: '#26262B', use: '캡션, 메타 정보' },
  { group: 'Accent text', token: '--accent-fg', tw: 'text-accent-fg', value: '#D4006A', use: '작은 강조 텍스트, 링크 호버' },
  { group: 'Border', token: '--border', tw: 'border-line', value: '#D9D9DF', use: '구분선, 기본 테두리' },
  { group: 'Border strong', token: '--border-strong', tw: 'border-line-strong', value: '#111111', use: '강조 테두리, 포커스 입력' },
  { group: 'Hover', token: '--hover', tw: 'bg-hover', value: '#FF5B35', use: '버튼·인터랙티브 호버' },
  { group: 'Hover surface', token: '--hover-surface', tw: 'bg-hover-surface', value: '#FFD6E7', use: '리스트·아이콘 버튼 호버 면' },
  { group: 'Active', token: '--active', tw: 'bg-active', value: '#F04A24', use: '눌림 상태' },
  { group: 'Disabled', token: '--disabled / --disabled-fg', tw: 'bg-disabled', value: '#E4E4E8 / #9C9CA6', use: '비활성 요소' },
  { group: 'Success', token: '--success / --success-soft', tw: 'text-success', value: '#007A4D / #DFF5EA', use: '완료, 복사됨 (5.3:1)' },
  { group: 'Error', token: '--error / --error-soft', tw: 'text-error', value: '#D92D20 / #FFE4E0', use: '오류 안내 (4.9:1)' },
  { group: 'Focus', token: '--focus', tw: 'outline', value: '#FF2D8D', use: '키보드 포커스 링 (핑크·오렌지 면에서는 검정)' },
] as const

export const SURFACES = [
  { id: 'light', label: 'Light', note: '기본' },
  { id: 'soft', label: 'Soft', note: 'Collection 페이지' },
  { id: 'dark', label: 'Dark', note: 'Hero · Footer' },
  { id: 'pink', label: 'Pink', note: 'Beauty Lab' },
  { id: 'orange', label: 'Orange', note: 'Statement' },
] as const

export const TYPE_SCALE = [
  { cls: 't-display', name: 'Display', sample: 'Glossy', font: 'Bebas Neue 400', size: '88 → 280', lh: '0.85', ls: '0' },
  { cls: 't-h1', name: 'H1', sample: 'Beauty Lab', font: 'Bebas Neue 400', size: '56 → 160', lh: '0.88', ls: '0.005em' },
  { cls: 't-h2', name: 'H2', sample: 'The return of wet look', font: 'Bebas Neue 400', size: '44 → 96', lh: '0.92', ls: '0.01em' },
  { cls: 't-h3', name: 'H3', sample: 'Chrome lacquer collection', font: 'Space Grotesk 700', size: '26 → 40', lh: '1.1', ls: '-0.02em' },
  { cls: 't-h4', name: 'H4', sample: 'Lacquer Lip Gloss 01 Mirror Pink', font: 'Space Grotesk 600', size: '20 → 24', lh: '1.25', ls: '-0.01em' },
  { cls: 't-body-lg', name: 'Body Large', sample: '매트의 시대가 끝났다. 올 시즌은 유리처럼 빛나는 입술.', font: 'Inter / Pretendard 400', size: '19 → 22', lh: '1.6', ls: '-0.005em' },
  { cls: 't-body', name: 'Body', sample: '얇게 한 번이면 투명한 광택, 겹쳐 바르면 라커처럼 진한 컬러로 완성되는 하이샤인 텍스처.', font: 'Inter / Pretendard 400', size: '17 → 18', lh: '1.7', ls: '-0.003em (KO -0.01em)' },
  { cls: 't-caption', name: 'Caption', sample: 'Photo — Issue 01 · 2026.12.01', font: 'Inter 400', size: '15', lh: '1.45', ls: '0.01em' },
  { cls: 't-label', name: 'Label', sample: 'Issue 01 / Trend', font: 'Space Grotesk 600', size: '12', lh: '1.2', ls: '0.14em · uppercase' },
] as const

export const FONT_ROLES = [
  { font: 'Bebas Neue', family: 'font-display', use: '영문 대형 제목 (Display · H1 · H2), 대문자 전용', not: '한글, 본문, 소문자 문장' },
  { font: 'Space Grotesk', family: 'font-heading', use: 'H3 · H4 · 라벨 · 버튼 · 내비 · 가격', not: '긴 본문' },
  { font: 'Inter', family: 'font-body', use: '영문 본문 · 숫자/데이터 (.t-num = tabular-nums)', not: '대형 디스플레이' },
  { font: 'Pretendard', family: 'font-ko', use: '한글 본문 (Inter 스택의 폴백으로 자동) · 한글 제목 800', not: '영문 대형 제목' },
] as const

export const SPACING = [
  ['space-1', 4], ['space-2', 8], ['space-3', 12], ['space-4', 16], ['space-6', 24], ['space-8', 32],
  ['space-12', 48], ['space-16', 64], ['space-24', 96], ['space-32', 128], ['space-40', 160],
] as const

export const LAYOUT_TOKENS = [
  { token: '--content-max', value: '1440px', use: '최대 콘텐츠 너비' },
  { token: '--reading-max', value: '680px', use: '기사 본문 읽기 폭' },
  { token: '--gutter-x', value: '20 → 80px (fluid)', use: '좌우 여백 · PC 1440 기준 80px' },
  { token: '--section-y', value: '80 → 160px', use: '섹션 상하 간격' },
  { token: '--section-y-sm', value: '56 → 96px', use: '작은 섹션·푸터' },
  { token: '--grid-gap', value: '16 / 20 / 24px', use: '그리드 거터 (Mobile / Tablet·Laptop / Desktop)' },
  { token: '--card-gap', value: '16 / 20 / 24px', use: '카드 간격' },
  { token: '--header-h', value: '64 / 72 / 80px', use: '헤더 높이' },
] as const

export const BREAKPOINTS = [
  { name: 'Mobile', range: '360 – 767', prefix: '(기본)', cols: 4, gutter: '20–34px', note: '1열 스택, 커서·패럴랙스 제거, 햄버거 메뉴' },
  { name: 'Tablet', range: '768 – 1023', prefix: 'md:', cols: 8, gutter: '34–45px', note: '2열, 가로 스크롤은 스와이프, 햄버거 메뉴' },
  { name: 'Laptop', range: '1024 – 1439', prefix: 'lg:', cols: 12, gutter: '45–61px', note: '비대칭 스플릿 시작, 데스크톱 내비' },
  { name: 'Desktop', range: '1440 +', prefix: 'xl:', cols: 12, gutter: '80px', note: '풀 연출, 최대 폭 1440 고정' },
] as const

export const RATIOS = [
  { cls: 'ratio-tall', label: '2:3', use: '대형 제품·룩' },
  { cls: 'ratio-product', label: '3:4', use: '제품 카드' },
  { cls: 'ratio-portrait', label: '4:5', use: '에디토리얼 카드' },
  { cls: 'ratio-square', label: '1:1', use: '썸네일·모달' },
  { cls: 'ratio-landscape', label: '3:2', use: '기사 본문' },
  { cls: 'ratio-wide', label: '16:9', use: '피처 배너' },
  { cls: 'ratio-cinema', label: '21:9', use: '풀블리드 히어로' },
] as const

export const INTERACTIONS = [
  { el: 'Primary button', hover: '버튼 핑크 → 검정 + Gloss Sweep', active: 'Active 색 + scale 0.97', focus: '3px 핑크 링 · offset 3', dur: '300ms / sweep 600ms' },
  { el: 'Secondary button', hover: '배경·글자 반전', active: 'scale 0.97', focus: '동일', dur: '300ms' },
  { el: 'Text link', hover: '밑줄 왼→오 드로잉 + Accent 색', active: '—', focus: '밑줄 고정 + 링', dur: '300ms' },
  { el: 'Card', hover: '이미지 교체 + 1.04 확대 + 셰이드 칩 등장', active: '—', focus: '카드 전체 링 (stretched)', dur: '300 / 600ms' },
  { el: 'Image', hover: 'scale 1.04 (부모 group 호버)', active: '—', focus: '—', dur: '600ms' },
  { el: 'Navigation', hover: '75% → 100% 불투명 + 밑줄', active: '현재 페이지 밑줄 고정 (aria-current)', focus: '링', dur: '150 / 300ms' },
  { el: 'Filter · Category', hover: '테두리 강조 + Hover surface', active: '선택 시 반전, 밑줄 이동(layout)', focus: '링 · 방향키 이동', dur: 'spring' },
  { el: 'Overlay (modal·menu)', hover: '—', active: '—', focus: '포커스 트랩 · ESC · 닫으면 복귀', dur: '450–600ms' },
] as const
