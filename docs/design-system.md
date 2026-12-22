# GLOSSY Design System v0.1

> Bold Beauty × Futuristic Editorial
> 살아 있는 문서: `npm run dev` → http://localhost:5173/styleguide
> 값의 단일 출처: `src/styles/tokens.css`

---

## 0. 구조

```
src/
├─ app/                 RootLayout(헤더·본문·푸터 셸), router
├─ components/
│  ├─ layout/           Header, Navigation, MobileNavigation, Footer, Logo
│  ├─ ui/               Button, TextLink, SectionTitle, SearchBar, FilterTab,
│  │                    CategoryButton, Loading, EmptyState, SmartImage, ChromeBadge
│  ├─ cards/            ProductCard, EditorialCard
│  └─ overlays/         ProductModal
├─ hooks/               useFocusTrap, useLockBodyScroll, useScrollHeader
├─ data/                site.ts (내비·SNS·브랜드 문구) — STEP 05에서 *.json 추가
├─ lib/                 cn, format
├─ pages/               ComingSoon(임시 라우트), Styleguide/
├─ styles/
│  ├─ index.css         Tailwind + 폰트 + @theme (Tailwind 설정)
│  ├─ tokens.css        원시·시맨틱 토큰, surface 테마
│  ├─ base.css          리셋, 포커스, reduced-motion
│  ├─ typography.css    .t-display ~ .t-label, .t-num
│  ├─ layout.css        .page-grid, .grid-12, 비대칭 프리셋, 비율
│  └─ effects.css       Gloss Sweep, 크롬, 링크 밑줄, 줌, 눌림, shimmer
├─ types/content.ts
└─ assets/placeholders/ 임시 SVG (STEP 04에서 실제 사진으로 교체)
```

**Tailwind 설정**: v4 CSS-first 방식이라 `tailwind.config.js` 없이 `styles/index.css`의 `@theme`가 설정 파일 역할.
`@theme inline`으로 Tailwind 색·폰트가 CSS 변수를 그대로 참조 → 토큰을 바꾸면 클래스도 따라 바뀜.

---

## 1. Color Tokens

### 원시 토큰
| Token | Hex | 역할 |
|---|---|---|
| `--gl-pink` | #FF2D8D | Primary · 키 비주얼 |
| `--gl-orange` | #FF5B35 | Primary · 호버, 임팩트 섹션 |
| `--gl-chrome` | #C8C8D0 | Secondary · 배지, 장식 |
| `--gl-black` | #111111 | Secondary · 텍스트, 다크 섹션 |
| `--gl-white` | #FFFFFF | Secondary · 기본 배경 |
| `--gl-soft-pink` | #FFD6E7 | 섹션 리듬 |
| `--gl-light-gray` | #F2F2F2 | 구획, 서피스 |
| `--gl-pink-ink` | #D4006A | 흰 배경 위 작은 핑크 텍스트 (5.2:1) |
| `--gl-gray-ink` | #26262B | 흰 배경 위 보조 텍스트 (15:1) |
| `--gl-pink-button` | #E0107A | 흰 글자를 올리는 버튼 전용 핑크 (4.6:1) |
| `--campaign-gradient` | #FF9A62 → #FF7F9A → #FF62B0 | 홈 히어로 배경 (검정 글자, 큰 흰색 GLOSSY 전용) |

### 시맨틱 토큰 (Light 기준)
| 이름 | 변수 | Tailwind | 값 |
|---|---|---|---|
| Background | `--bg` | `bg-bg` | #FFFFFF |
| Surface | `--surface` | `bg-surface` | #F2F2F2 |
| Text Primary | `--fg` | `text-fg` | #111111 |
| Text Secondary | `--fg-muted` | `text-fg-muted` | #26262B |
| Accent text | `--accent-fg` | `text-accent-fg` | #D4006A |
| Border | `--border` | `border-line` | #D9D9DF |
| Border strong | `--border-strong` | `border-line-strong` | #111111 |
| Hover | `--hover` | `bg-hover` | #FF5B35 |
| Hover surface | `--hover-surface` | `bg-hover-surface` | #FFD6E7 |
| Active | `--active` | `bg-active` | #F04A24 |
| Disabled | `--disabled` / `--disabled-fg` | `bg-disabled` | #E4E4E8 / #9C9CA6 |
| Success | `--success` / `--success-soft` | `text-success` | #007A4D / #DFF5EA |
| Error | `--error` / `--error-soft` | `text-error` | #D92D20 / #FFE4E0 |
| Focus | `--focus` | — | #FF2D8D |

### Surface 테마
섹션에 `data-surface="light | soft | gray | dark | pink | orange"` → 시맨틱 토큰 전체 전환.
- 핑크·오렌지 면: 글자·보조 텍스트·포커스 링 모두 검정, Primary 버튼은 검정 → 호버 흰색
- 다크 면: 보조 텍스트 크롬(11.3:1), 강조 텍스트 핫핑크(5.4:1)
- 소프트 면: 보조 텍스트 #55555D, 강조 텍스트 #B0005A (AA 보정)

---

## 2. Typography

| 서체 | 클래스 | 용도 | 금지 |
|---|---|---|---|
| Bebas Neue | `font-display` | 영문 대형 제목 Display·H1·H2 (대문자) | 한글, 본문 |
| Space Grotesk | `font-heading` | H3·H4, 라벨, 버튼, 내비, 가격 | 긴 본문 |
| Inter | `font-body` | 영문 본문, 숫자·데이터 | 대형 디스플레이 |
| Pretendard | `font-ko` | 한글 본문(Inter 스택 폴백), 한글 제목 800 | 영문 대형 제목 |

| 단계 | 클래스 | 서체·굵기 | 크기 (360→1440) | 행간 | 자간 |
|---|---|---|---|---|---|
| Display | `.t-display` | Bebas 400 | 88 → 280 | 0.85 | 0 |
| H1 | `.t-h1` | Bebas 400 | 56 → 160 | 0.88 | 0.005em |
| H2 | `.t-h2` | Bebas 400 | 44 → 96 | 0.92 | 0.01em |
| H3 | `.t-h3` | Space Grotesk 700 | 26 → 40 | 1.1 | -0.02em |
| H4 | `.t-h4` | Space Grotesk 600 | 20 → 24 | 1.25 | -0.01em |
| Body Large | `.t-body-lg` | Inter/Pretendard 400 | 19 → 22 | 1.6 | -0.005em |
| Body | `.t-body` | Inter/Pretendard 400 | 17 → 18 | 1.7 | -0.003em (KO -0.01em) |
| Caption | `.t-caption` | Inter 400 | 15 | 1.45 | 0.01em |
| Label | `.t-label` | Space Grotesk 600 | 12 | 1.2 | 0.14em, 대문자 |

- 숫자·데이터: `.t-num` (tabular-nums) — 가격, 개수, 날짜
- 한글 제목: `.t-ko-heading` (Pretendard 800, -0.03em, keep-all)

---

## 3. Spacing

4px 기반: `--space-1`(4) · 2(8) · 3(12) · 4(16) · 6(24) · 8(32) · 12(48) · 16(64) · 24(96) · 32(128) · 40(160)

| 레이아웃 토큰 | 값 | 용도 |
|---|---|---|
| `--content-max` | 1440px | 최대 콘텐츠 너비 |
| `--reading-max` | 680px | 기사 본문 |
| `--gutter-x` | 20 → 80px | 좌우 여백 (PC 1440에서 80px) |
| `--section-y` | 80 → 160px | 섹션 상하 간격 |
| `--section-y-sm` | 56 → 96px | 작은 섹션·푸터 |
| `--card-gap` | 16 / 20 / 24px | 카드 간격 |
| `--header-h` | 64 / 72 / 80px | 헤더 높이 |

---

## 4. Grid

- `.grid-12`: Mobile 4 · Tablet 8 · Laptop/Desktop 12 컬럼, 거터 16 / 20 / 24px
- `.page-grid`: 이름 붙은 라인 `full` / `content` → 자식에 `.bleed`, `.bleed-left`, `.bleed-right`
- 비대칭 프리셋 (Laptop 이상): `.split-7-5`, `.split-5-7`, `.overlap`(이미지 1–7 + 텍스트 6–12 교차)
- 이미지 비율: `.ratio-tall` 2:3 · `.ratio-product` 3:4 · `.ratio-portrait` 4:5 · `.ratio-square` 1:1 · `.ratio-landscape` 3:2 · `.ratio-wide` 16:9 · `.ratio-cinema` 21:9

---

## 5. Breakpoints

| 이름 | 범위 | 접두사 | 컬럼 |
|---|---|---|---|
| Mobile | 360–767 | (기본) | 4 |
| Tablet | 768–1023 | `md:` | 8 |
| Laptop | 1024–1439 | `lg:` | 12 |
| Desktop | 1440+ | `xl:` | 12 |

Tailwind 기본 `sm`, `2xl`은 비활성화.

---

## 6. Components

| 컴포넌트 | 파일 | 주요 Props | 접근성 |
|---|---|---|---|
| Header | layout/Header | `tone` | 스킵 링크, 검색 패널 포커스 트랩 |
| Navigation | layout/Navigation | — | `aria-current` |
| Mobile Navigation | layout/MobileNavigation | `open`, `onClose` | dialog, 포커스 트랩, ESC, 라우트 이동 시 닫힘 |
| Footer | layout/Footer | — | 가상 브랜드 표기 |
| Primary / Secondary Button | ui/Button | `variant`, `size`, `icon`, `to`/`href` | 외부 링크 새 창 안내 |
| Text Link | ui/TextLink | `to`/`href`, `arrow` | 외부 링크 새 창 안내 |
| Section Title | ui/SectionTitle | `index`, `eyebrow`, `title`, `description`, `action`, `size`, `align` | 제목 레벨 지정 `as` |
| Search Bar | ui/SearchBar | `value`, `onChange`, `onSubmit`, `size` | `role="search"`, 라벨 |
| Filter Tab | ui/FilterTab | `items`, `value`, `onChange` | tablist, 방향키·Home·End |
| Category Button | ui/CategoryButton | `label`, `selected`, `count`, `swatch` | `aria-pressed` |
| Product Card | cards/ProductCard | `product`, `size`, `onQuickView` | 카드 전체 버튼(stretched) |
| Editorial Card | cards/EditorialCard | `article`, `variant` | 카드 전체 링크 |
| Product Modal | overlays/ProductModal | `product`, `onClose` | dialog, 포커스 트랩·복귀, ESC, 스크롤 잠금 |
| Loading | ui/Loading | `variant: inline·card·page` | `role="status"` |
| Empty State | ui/EmptyState | `title`, `description`, `action`, `suggestions` | `role="status"` |
| (보조) SmartImage | ui/SmartImage | `image`, `priority` | 로딩 실패 대체 이미지, CLS 방지 |
| (보조) ChromeBadge | ui/ChromeBadge | children | — |

---

## 7. Interaction Rules

| 요소 | Hover | Active | Focus | 시간 |
|---|---|---|---|---|
| Primary button | 버튼 핑크 → 검정 + Gloss Sweep | Active 색 + scale 0.97 | 3px 링, offset 3 | 300ms / sweep 600ms |
| Secondary button | 배경·글자 반전 | scale 0.97 | 동일 | 300ms |
| Text link | 밑줄 드로잉 + Accent 색 | — | 밑줄 고정 + 링 | 300ms |
| Card | 이미지 교체 + 1.04 확대 + 셰이드 칩 | — | 카드 전체 링 | 300/600ms |
| Navigation | 75→100% + 밑줄 | 현재 페이지 밑줄 고정 | 링 | 150/300ms |
| Filter·Category | 테두리 강조 + hover surface | 반전, 밑줄 이동 | 링, 방향키 | spring |
| Overlay | — | — | 트랩·ESC·복귀 | 450–600ms |

- 모션 토큰: `--dur-fast` 150 · `--dur-base` 300 · `--dur-slow` 600 · `--dur-reveal` 900 / `--ease-expo` · `--ease-io`
- 호버는 `@media (hover: hover)`에서만 → 터치 기기 오작동 방지
- 역할 분리: CSS = 마이크로 인터랙션 / Motion = 상태 기반 등장·퇴장·layout / GSAP = 스크롤 연출 (STEP 05)
- `prefers-reduced-motion`: CSS 즉시 완료, Motion `reducedMotion="user"`

---

## 8. Responsive Rules

1. 축소가 아닌 재배치 — 비대칭 스플릿은 Laptop 미만에서 세로 스택
2. Mobile 콘텐츠 순서: 제목 → 이미지 → 설명 → 액션, 장식 숨김
3. 가로 스크롤: Desktop은 GSAP pin, Tablet·Mobile은 네이티브 스와이프 + scroll-snap
4. 터치 타깃 최소 44×44px
5. 타이포는 clamp() 유동, 대형 제목은 잘리지 않게
6. Laptop 이상 가로 메뉴, 그 미만 풀스크린 메뉴
7. 호버 전용 정보 금지 — 포커스·상세에서도 확인 가능
8. Mobile에서 커서·패럴랙스 제거, 등장 거리 축소
9. 이미지 width/height + aspect-ratio로 CLS 방지, focal로 크롭 위치 지정
10. 입력창 16px 이상 (iOS 자동 확대 방지)

## 이미지·스크롤 모션 사용법 (STEP 04 추가)

- 이미지: `getImage(이름, 크롭, { focal, mobile })` (`src/lib/images.ts`) → `SmartImage`. AVIF/WebP srcset 자동, `mobile`은 1024px 미만에서 쓰는 별도 크롭
- 스크롤 모션: 페이지에서 `useScrollMotion(ref)`를 한 번 호출하고 마크업에 `data-reveal="lines | mask | fade"`, `data-drift="-90"` 지정
- 대형 타이틀: `RevealLines` + 조상에 `data-reveal="lines"`
- 마스크로 열리는 이미지: `ParallaxImage` (비율은 className)
- '동작 줄이기' 설정에서는 GSAP 모션을 만들지 않고 콘텐츠를 바로 표시

## 사진 톤 기준

- 사진의 주된 색은 핑크·오렌지·레드 계열만 사용. 받쳐 주는 색은 블랙·화이트·실버·피부톤
- 선명한 비비드 톤을 사용. 파스텔 핑크·연한 오렌지·베이지가 넓게 보이는 사진은 피하고, 조금 흐린 사진은 `saturate`로 채도를 올림
- 인물은 예쁘게 정돈된 뷰티 화보 위주. 바디 페인팅처럼 인상이 센 사진은 쓰지 않음
- 사진이 잘리지 않도록 원본 비율과 가까운 틀을 씀 (세로 인물은 2:3 `ratio-tall`)
- 파랑·보라·청록·노랑·무지개색이 눈에 띄는 사진은 쓰지 않음
- 배경 핑크가 보랏빛으로 치우치면 `image-sources.mjs`의 `hue`로 브랜드 핑크에 맞춤
- 예외: Beauty Lab 컬러 팔레트는 여러 색을 사용 (핑크·오렌지·골드·청록·보라·실버)

## 설명 문구 기준

- 질감, 바르는 방법, 결과처럼 구체적인 내용을 짧게 씀. 추상적인 비유와 세 단어 나열은 피함
- 한 줄 설명과 마지막 문장에는 마침표를 쓰지 않음. 한 줄 안에 문장이 두 개 이상 이어질 때만 사이에 사용
- 두 문장이면 가능한 한 줄을 나눔. 문장형은 해요체
