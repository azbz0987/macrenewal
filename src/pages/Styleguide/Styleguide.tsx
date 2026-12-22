import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { ProductDetail, ProductSummary } from '@/types/content'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { SearchBar } from '@/components/ui/SearchBar'
import { FilterTab } from '@/components/ui/FilterTab'
import { CategoryButton } from '@/components/ui/CategoryButton'
import { Loading } from '@/components/ui/Loading'
import { EmptyState } from '@/components/ui/EmptyState'
import { SmartImage } from '@/components/ui/SmartImage'
import { ChromeBadge } from '@/components/ui/ChromeBadge'
import { ProductCard } from '@/components/cards/ProductCard'
import { EditorialCard } from '@/components/cards/EditorialCard'
import { ProductModal } from '@/components/overlays/ProductModal'
import { Navigation } from '@/components/layout/Navigation'
import { MobileNavigation } from '@/components/layout/MobileNavigation'
import { BROKEN_IMAGE, SAMPLE_ARTICLES, SAMPLE_PRODUCTS } from './sampleData'
import {
  BREAKPOINTS, FONT_ROLES, INTERACTIONS, LAYOUT_TOKENS, PRIMITIVES, RATIOS, SEMANTIC, SPACING, SURFACES, TYPE_SCALE,
} from './tokens'

const SECTIONS = [
  ['colors', 'Color'], ['typography', 'Typography'], ['spacing', 'Spacing'], ['grid', 'Grid'],
  ['breakpoints', 'Breakpoints'], ['components', 'Components'], ['interaction', 'Interaction'], ['responsive', 'Responsive'],
] as const

export default function Styleguide() {
  useEffect(() => {
    document.title = 'Design System — MAC Redesign'
  }, [])

  return (
    <>
      <Hero />
      <nav
        aria-label="스타일 가이드 목차"
        className="sticky top-0 z-40 border-b-2 border-ink bg-paper text-ink"
      >
        <ul className="container-gl flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {SECTIONS.map(([id, label], i) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="flex min-h-12 items-center gap-2 px-3 font-heading text-sm font-semibold hover:text-pink-ink">
                <span className="t-num text-xs text-gray-ink">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ColorSection />
      <TypographySection />
      <SpacingSection />
      <GridSection />
      <BreakpointSection />
      <ComponentSection />
      <InteractionSection />
      <ResponsiveSection />
    </>
  )
}

/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section data-surface="dark" className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24">
      <div className="container-gl grid gap-10">
        <p className="t-label flex flex-wrap gap-x-4 gap-y-2 text-fg-muted">
          <span>Step 02</span>
          <span aria-hidden="true">/</span>
          <span>Design system</span>
          <span aria-hidden="true">/</span>
          <span className="t-num">v0.1</span>
        </p>
        <h1 className="t-display">
          Design
          <br />
          <span className="text-pink">System</span>
        </h1>
        <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="t-body-lg max-w-[52ch] text-fg-muted">
            Bold Beauty × Futuristic Editorial. 토큰은 CSS 변수 한 곳에서 관리하고, Tailwind는 그 변수를 참조해요. 섹션에
            <code className="mx-1 font-heading text-paper">data-surface</code>만 바꾸면 모든 컴포넌트가 배경에 맞게 색을 바꿔요.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#components" icon={<ArrowRight className="size-4" />}>
              Components
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function DocSection({
  id, index, title, description, surface, children,
}: {
  id: string; index: string; title: string; description: ReactNode; surface?: string; children: ReactNode
}) {
  return (
    <section id={id} data-surface={surface ?? 'light'} className="section scroll-mt-12">
      <div className="container-gl grid gap-12 md:gap-16">
        <SectionTitle index={index} eyebrow="Design system" title={title} description={description} />
        {children}
      </div>
    </section>
  )
}

function Block({ title, note, children, className }: { title: string; note?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn('grid gap-6 border-t-2 border-line-strong pt-6', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="t-h3">{title}</h3>
        {note && <p className="t-caption max-w-[60ch]">{note}</p>}
      </div>
      {children}
    </div>
  )
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="-mx-[var(--gutter-x)] overflow-x-auto px-[var(--gutter-x)] md:mx-0 md:px-0">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-line-strong">
            {head.map((h) => (
              <th key={h} scope="col" className="t-label py-3 pr-4 align-bottom">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line">
              {row.map((cell, j) => (
                <td key={j} className={cn('py-3 pr-4 align-top', j === 0 && 'font-heading font-semibold')}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Code = ({ children }: { children: ReactNode }) => (
  <code className="t-num whitespace-nowrap font-heading text-[0.8125rem] text-accent-fg">{children}</code>
)

/* ---------------------------------- 01 ---------------------------------- */

function ColorSection() {
  return (
    <DocSection
      id="colors"
      index="01"
      title="Color tokens"
      description="원시 토큰(--gl-*)과 시맨틱 토큰(--bg, --fg …) 2단계. 컴포넌트는 시맨틱 토큰만 써서 섹션 배경이 바뀌어도 대비가 유지돼요."
    >
      <Block title="Brand primitives" note="Pink Ink · Gray Ink는 접근성 보정용 (STEP 01 결정)">
        <ul className="grid grid-cols-2 border-2 border-line-strong md:grid-cols-3 lg:grid-cols-5">
          {PRIMITIVES.map((c) => (
            <li
              key={c.token}
              className="flex min-h-48 flex-col justify-end gap-1 p-4 md:min-h-56"
              style={{ background: c.hex, color: c.dark ? '#fff' : '#111' }}
            >
              <span className="font-display text-3xl uppercase leading-none">{c.name}</span>
              <span className="t-num font-heading text-sm font-semibold">{c.hex}</span>
              <span className="font-heading text-xs opacity-85">{c.token}</span>
              <span className="text-xs leading-snug opacity-85">{c.role}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Semantic tokens" note="Tailwind 클래스는 같은 변수를 참조 (예: text-fg-muted → var(--fg-muted))">
        <Table
          head={['Token', 'CSS variable', 'Tailwind', 'Light value', 'Usage']}
          rows={SEMANTIC.map((s) => [
            s.group,
            <Code>{s.token}</Code>,
            <Code>{s.tw}</Code>,
            <span className="t-num">{s.value}</span>,
            <span className="text-fg-muted">{s.use}</span>,
          ])}
        />
      </Block>

      <Block title="Surfaces" note="data-surface 하나로 텍스트·테두리·버튼·포커스 색이 함께 전환. 핑크·오렌지 면의 글자는 항상 검정">
        <div className="grid gap-px border-2 border-line-strong bg-line-strong sm:grid-cols-2 lg:grid-cols-5">
          {SURFACES.map((s) => (
            <div key={s.id} data-surface={s.id} className="grid content-between gap-8 p-5">
              <div className="grid gap-2">
                <p className="t-label text-fg-muted">{s.note}</p>
                <p className="font-display text-5xl uppercase leading-none">{s.label}</p>
                <p className="text-sm text-fg-muted">보조 텍스트 · Secondary</p>
                <p className="text-sm font-semibold text-accent-fg">Accent text</p>
              </div>
              <div className="grid justify-items-start gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Status" note="성공·오류는 텍스트 + 아이콘/문구로 함께 전달 (색만으로 의미 전달 금지)">
        <div className="grid gap-4 md:grid-cols-2">
          <p role="status" className="border-l-4 border-success bg-success-soft px-4 py-3 text-sm font-semibold text-success">
            Success · 링크를 복사했어요
          </p>
          <p role="alert" className="border-l-4 border-error bg-error-soft px-4 py-3 text-sm font-semibold text-error">
            Error · 이미지를 불러오지 못했어요
          </p>
        </div>
      </Block>
    </DocSection>
  )
}

/* ---------------------------------- 02 ---------------------------------- */

function TypographySection() {
  return (
    <DocSection
      id="typography"
      index="02"
      surface="soft"
      title="Typography"
      description="4개 서체를 역할로 분리. 영문 대형 제목은 Bebas Neue, UI·숫자 라벨은 Space Grotesk, 본문은 Inter + Pretendard 스택."
    >
      <Block title="Font roles">
        <Table
          head={['Font', 'Tailwind', 'Use', 'Avoid']}
          rows={FONT_ROLES.map((f) => [f.font, <Code>{f.family}</Code>, f.use, <span className="text-fg-muted">{f.not}</span>])}
        />
      </Block>

      <Block title="Type scale" note="모든 크기는 clamp()로 360px → 1440px 사이 유동 변화. 클래스 이름으로 바로 사용">
        <ul className="grid">
          {TYPE_SCALE.map((t) => (
            <li key={t.cls} className="grid gap-3 border-b border-line py-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8">
              <div className="grid content-start gap-1 text-sm">
                <p className="font-heading font-bold">{t.name}</p>
                <Code>.{t.cls}</Code>
                <p className="t-caption">
                  {t.font} · <span className="t-num">{t.size}px</span>
                  <br />
                  lh {t.lh} · ls {t.ls}
                </p>
              </div>
              <p className={cn(t.cls, 'min-w-0 overflow-hidden text-ellipsis', t.cls === 't-display' && 'whitespace-nowrap')}>
                {t.sample}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Korean · English · Numbers">
        <div className="grid gap-px border-2 border-line-strong bg-line-strong md:grid-cols-3">
          <div className="grid content-start gap-3 bg-paper p-6">
            <p className="t-label text-gray-ink">영문 대형 제목</p>
            <p className="t-h2">Chrome lids</p>
            <p className="t-caption">Bebas Neue · 대문자 · 한글 사용 금지</p>
          </div>
          <div className="grid content-start gap-3 bg-paper p-6">
            <p className="t-label text-gray-ink">한글 제목 · 본문</p>
            <p className="t-ko-heading">유리처럼 빛나는 입술</p>
            <p className="t-body">Pretendard · keep-all 줄바꿈 · 자간 -0.01em</p>
          </div>
          <div className="grid content-start gap-3 bg-paper p-6">
            <p className="t-label text-gray-ink">숫자 · 데이터</p>
            <p className="t-num font-heading text-4xl font-bold">₩32,000</p>
            <p className="t-num t-body">01 · 6 shades · 2026.12.15</p>
            <p className="t-caption">.t-num = tabular-nums → 자릿수 정렬</p>
          </div>
        </div>
      </Block>
    </DocSection>
  )
}

/* ---------------------------------- 03 ---------------------------------- */

function SpacingSection() {
  return (
    <DocSection id="spacing" index="03" title="Spacing" description="4px 기반 스케일. 섹션·거터·카드 간격은 화면 크기에 따라 유동 변화하는 레이아웃 토큰으로 관리.">
      <Block title="Scale">
        <ul className="grid gap-2">
          {SPACING.map(([name, px]) => (
            <li key={name} className="grid grid-cols-[6.5rem_3rem_minmax(0,1fr)] items-center gap-3 text-sm">
              <Code>--{name}</Code>
              <span className="t-num text-fg-muted">{px}px</span>
              <span className="h-4 bg-pink" style={{ width: `${(px / 160) * 100}%` }} />
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Layout tokens">
        <Table head={['Token', 'Value', 'Use']} rows={LAYOUT_TOKENS.map((l) => [<Code>{l.token}</Code>, <span className="t-num">{l.value}</span>, l.use])} />
      </Block>
    </DocSection>
  )
}

/* ---------------------------------- 04 ---------------------------------- */

function GridSection() {
  return (
    <DocSection
      id="grid"
      index="04"
      surface="gray"
      title="Grid"
      description="Mobile 4 · Tablet 8 · Laptop 이상 12컬럼. 이름 붙은 라인(.page-grid)으로 본문 폭과 풀블리드를 한 그리드 안에서 처리하고, 비대칭 프리셋으로 에디토리얼 구성을 지원."
    >
      <Block title="Columns" note="창 너비를 바꾸면 컬럼 수가 바뀌어요">
        <div className="grid-12 h-32">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={cn(
                'col-span-1! grid place-items-center bg-pink/25 font-heading text-xs font-semibold',
                i >= 4 && 'hidden md:grid',
                i >= 8 && 'md:hidden lg:grid',
              )}
            >
              <span className="t-num">{i + 1}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Asymmetric presets" note=".split-7-5 · .split-5-7 · .overlap — Laptop 미만에서는 세로 스택으로 전환">
        <div className="grid gap-10">
          <div className="grid-12 split-7-5 gap-y-4">
            <div className="ratio-landscape grid place-items-center bg-ink font-display text-3xl text-paper">7 col</div>
            <div className="grid place-items-center bg-paper p-6 font-display text-3xl lg:self-end lg:py-16">4 col · offset</div>
          </div>
          <div className="grid-12 overlap gap-y-4">
            <div className="ratio-wide grid place-items-start bg-orange p-4 font-display text-3xl">Image 7 col</div>
            <div className="grid gap-2 bg-paper p-6 shadow-[8px_8px_0_var(--gl-black)] lg:p-10">
              <p className="t-label">.overlap</p>
              <p className="t-h3">이미지 위로 겹치는 텍스트 블록</p>
              <p className="t-body text-fg-muted">6–12 컬럼이 이미지의 6–7 컬럼과 교차</p>
            </div>
          </div>
        </div>
      </Block>

      <Block title="Full bleed" note=".page-grid 안에서 .bleed / .bleed-left / .bleed-right">
        <div className="page-grid -mx-[var(--gutter-x)] gap-y-3 [--content-max:100%]">
          <div className="bg-paper p-4 font-heading text-sm font-semibold">content</div>
          <div className="bleed-right bg-ink p-4 font-heading text-sm font-semibold text-paper">bleed-right → 오른쪽 화면 끝까지</div>
          <div className="bleed bg-pink p-4 font-heading text-sm font-semibold">bleed → 화면 전체</div>
        </div>
      </Block>

      <Block title="Image ratios">
        <ul className="grid grid-cols-3 items-end gap-3 md:grid-cols-7">
          {RATIOS.map((r) => (
            <li key={r.cls} className="grid gap-2">
              <div className={cn(r.cls, 'grid place-items-center bg-chrome font-display text-2xl')}>{r.label}</div>
              <p className="t-caption">
                <Code>.{r.cls}</Code>
                <br />
                {r.use}
              </p>
            </li>
          ))}
        </ul>
      </Block>
    </DocSection>
  )
}

/* ---------------------------------- 05 ---------------------------------- */

function useCurrentBreakpoint() {
  const get = () => {
    const w = window.innerWidth
    return w >= 1440 ? 'Desktop' : w >= 1024 ? 'Laptop' : w >= 768 ? 'Tablet' : 'Mobile'
  }
  const [bp, setBp] = useState(get)
  useEffect(() => {
    const onResize = () => setBp(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return bp
}

function BreakpointSection() {
  const current = useCurrentBreakpoint()
  return (
    <DocSection id="breakpoints" index="05" title="Breakpoints" description="모바일 우선. Tailwind 기본 sm·2xl은 비활성화하고 md · lg · xl 3개만 사용.">
      <div className="grid gap-px border-2 border-line-strong bg-line-strong md:grid-cols-4">
        {BREAKPOINTS.map((b) => {
          const active = b.name === current
          return (
            <div key={b.name} className={cn('grid content-start gap-3 p-5', active ? 'bg-pink text-ink' : 'bg-paper')}>
              <p className="t-label flex items-center gap-2">
                {b.prefix}
                {active && <span className="rounded-full bg-ink px-2 py-1 text-[0.625rem] text-paper">Now</span>}
              </p>
              <p className="font-display text-5xl uppercase leading-none">{b.name}</p>
              <p className="t-num font-heading font-semibold">{b.range}px</p>
              <p className="text-sm">
                <span className="t-num">{b.cols}</span> cols · gutter {b.gutter}
              </p>
              <p className="text-sm opacity-80">{b.note}</p>
            </div>
          )
        })}
      </div>
    </DocSection>
  )
}

/* ---------------------------------- 06 ---------------------------------- */

function ComponentSection() {
  const [modalProduct, setModalProduct] = useState<ProductDetail | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')
  const [topic, setTopic] = useState('all')
  const [category, setCategory] = useState('all')
  const [emptyMessage, setEmptyMessage] = useState('')

  const openQuickView = (p: ProductSummary) => setModalProduct(SAMPLE_PRODUCTS.find((d) => d.id === p.id) ?? null)

  const categories = [
    { id: 'all', label: 'All', count: 24 },
    { id: 'lip', label: 'Lip', count: 8, swatch: '#FF2D8D' },
    { id: 'eye', label: 'Eye', count: 6, swatch: '#C8C8D0' },
    { id: 'face', label: 'Face', count: 6, swatch: '#FF5B35' },
    { id: 'nail', label: 'Nail', count: 4, swatch: '#111111' },
  ]

  return (
    <DocSection
      id="components"
      index="06"
      title="Components"
      description="16개 공통 컴포넌트. 모든 버튼·링크는 실제로 동작하고, 아직 없는 페이지는 임시 라우트(STEP 05에서 제작)로 연결돼요."
    >
      <Block title="Header · Navigation" note="이 페이지 상단 헤더가 실제 컴포넌트. 스크롤하면 솔리드 전환, 아래로 내리면 숨고 위로 올리면 다시 나타나요. 검색 아이콘 → 검색 패널">
        <div className="grid gap-4 border border-line bg-surface p-5">
          <p className="t-label text-fg-muted">Navigation (Laptop 이상 표시)</p>
          <Navigation />
        </div>
      </Block>

      <Block title="Mobile navigation" note="1024px 미만에서 햄버거로 열림. 포커스 트랩 · ESC · 라우트 이동 시 자동 닫힘">
        <div>
          <Button variant="secondary" onClick={() => setMobileNavOpen(true)}>
            Open mobile menu
          </Button>
        </div>
        <MobileNavigation id="styleguide-mobile-nav" open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      </Block>

      <Block title="Footer" note="페이지 맨 아래 실제 컴포넌트 · 가상 브랜드 표기 포함">
        <div>
          <Button variant="secondary" onClick={() => document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' })}>
            Scroll to footer
          </Button>
        </div>
      </Block>

      <Block title="Buttons" note="Primary · Secondary × md · lg × 아이콘 × 비활성">
        <div className="grid gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Explore collection</Button>
            <Button size="lg" icon={<ArrowRight className="size-4" />}>Enter the lab</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary">View all</Button>
            <Button variant="secondary" size="lg" icon={<Sparkles className="size-4" />}>Try in lab</Button>
            <Button variant="secondary" disabled>Disabled</Button>
          </div>
        </div>
      </Block>

      <Block title="Text link">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          <TextLink to="/editorial">Internal link</TextLink>
          <TextLink to="/collection" arrow>With arrow</TextLink>
          <TextLink href="https://github.com/azbz0987">External link</TextLink>
        </div>
      </Block>

      <Block title="Section title" note="index · eyebrow · title · description · action 조합">
        <div className="grid gap-16">
          <SectionTitle
            index="02"
            eyebrow="Featured collection"
            title="Heat wave"
            description="햇볕에 달아오른 피부를 닮은 오렌지·코랄 컬렉션. 리퀴드 블러시와 글로스 6종."
            action={{ label: 'View collection', to: '/collection' }}
          />
          <SectionTitle eyebrow="Beauty lab" title="Pick your shade" align="center" description="부위와 컬러, 피니시를 고르면 화면이 그 색으로 바뀌어요." />
        </div>
      </Block>

      <Block title="Search bar" note="md(필터 바) · lg(검색 오버레이). Enter 제출, X로 지우기">
        <div className="grid gap-10 md:grid-cols-2">
          <SearchBar value={query} onChange={setQuery} onSubmit={setSubmitted} />
          <SearchBar size="lg" value={query} onChange={setQuery} onSubmit={setSubmitted} placeholder="Search" />
        </div>
        <p className="t-caption" aria-live="polite">
          Submitted: <span className="t-num font-semibold text-fg">{submitted || '—'}</span>
        </p>
      </Block>

      <Block title="Filter tab" note="방향키 · Home · End로 이동, 밑줄이 선택 항목으로 이동">
        <FilterTab
          label="에디토리얼 토픽"
          value={topic}
          onChange={setTopic}
          items={[
            { id: 'all', label: 'All', count: 6 },
            { id: 'trend', label: 'Trend', count: 2 },
            { id: 'lookbook', label: 'Lookbook', count: 2 },
            { id: 'backstage', label: 'Backstage', count: 1 },
            { id: 'how-to', label: 'How-to', count: 1 },
          ]}
        />
        <p className="t-caption">Selected: <span className="font-semibold text-fg">{topic}</span></p>
      </Block>

      <Block title="Category button" note="aria-pressed 토글 · 스와치 · 개수">
        <div className="-mx-[var(--gutter-x)] flex gap-2 overflow-x-auto px-[var(--gutter-x)] [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {categories.map((c) => (
            <CategoryButton
              key={c.id}
              label={c.label}
              count={c.count}
              swatch={c.swatch}
              selected={category === c.id}
              onClick={() => setCategory(c.id)}
            />
          ))}
        </div>
      </Block>

      <Block title="Product card" note="비대칭 크기 lg · md · sm. 호버 시 이미지 교체 · 셰이드 칩 · Gloss. 클릭하면 퀵뷰 모달 (이미지는 임시 SVG)">
        <div className="grid items-start gap-[var(--card-gap)] gap-y-12 md:grid-cols-12">
          <ProductCard product={SAMPLE_PRODUCTS[0]} size="lg" onQuickView={openQuickView} className="md:col-span-5" />
          <ProductCard product={SAMPLE_PRODUCTS[1]} size="md" onQuickView={openQuickView} className="md:col-span-4 md:mt-24" />
          <ProductCard product={SAMPLE_PRODUCTS[2]} size="sm" onQuickView={openQuickView} className="md:col-span-3 md:mt-48" />
        </div>
      </Block>

      <Block title="Product modal" note="Desktop 중앙 스플릿 · Mobile 하단 시트. 셰이드 선택 시 배경 컬러 변경">
        <div>
          <Button onClick={() => setModalProduct(SAMPLE_PRODUCTS[0])}>Open quick view</Button>
        </div>
      </Block>

      <Block title="Editorial card" note="feature · standard · row">
        <EditorialCard article={SAMPLE_ARTICLES[0]} variant="feature" />
        <div className="grid gap-[var(--card-gap)] gap-y-12 md:grid-cols-2 lg:grid-cols-12">
          <EditorialCard article={SAMPLE_ARTICLES[1]} className="lg:col-span-5" />
          <div className="grid content-start lg:col-span-6 lg:col-start-7">
            <p className="t-label mb-2 text-fg-muted">Row</p>
            {SAMPLE_ARTICLES.map((a) => (
              <EditorialCard key={a.id} article={a} variant="row" />
            ))}
          </div>
        </div>
      </Block>

      <Block title="Loading">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="grid content-start gap-3 border border-line p-6">
            <p className="t-label text-fg-muted">Inline</p>
            <Loading />
          </div>
          <div className="grid content-start gap-3 border border-line p-6">
            <p className="t-label text-fg-muted">Card skeleton</p>
            <Loading variant="card" label="제품 불러오는 중" className="max-w-56" />
          </div>
          <div className="grid content-start gap-3 border border-line p-6">
            <p className="t-label text-fg-muted">Page</p>
            <Loading variant="page" className="min-h-64" />
          </div>
        </div>
      </Block>

      <Block title="Empty state">
        <EmptyState
          suggestions={['Wet look', 'Orange', 'Chrome']}
          onSuggestion={(k) => setEmptyMessage(`'${k}' 검색 실행`)}
          action={{ label: 'Reset filters', onClick: () => setEmptyMessage('필터 초기화') }}
        />
        <p className="t-caption" aria-live="polite">Last action: <span className="font-semibold text-fg">{emptyMessage || '—'}</span></p>
      </Block>

      <Block title="Image fallback · Chrome badge" note="이미지 로딩 실패 시 브랜드 대체 이미지 · 크롬 라벨은 작은 면적에만">
        <div className="grid grid-cols-2 items-start gap-6 md:grid-cols-4">
          <div className="ratio-product relative">
            <SmartImage image={BROKEN_IMAGE} className="absolute inset-0" />
          </div>
          <div className="flex flex-wrap content-start gap-2">
            <ChromeBadge>Issue 01</ChromeBadge>
            <ChromeBadge>Chrome Lacquer</ChromeBadge>
            <ChromeBadge>New</ChromeBadge>
          </div>
        </div>
      </Block>

      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
    </DocSection>
  )
}

/* ---------------------------------- 07 ---------------------------------- */

function InteractionSection() {
  return (
    <DocSection
      id="interaction"
      index="07"
      surface="dark"
      title="Interaction rules"
      description="같은 종류의 요소는 같은 방식으로 반응. 호버 효과는 마우스 기기(hover: hover)에서만, 포커스는 키보드 사용 시에만 표시."
    >
      <Block title="Element behavior">
        <Table
          head={['Element', 'Hover', 'Active', 'Focus', 'Duration']}
          rows={INTERACTIONS.map((r) => [r.el, r.hover, r.active, r.focus, <span className="t-num text-fg-muted">{r.dur}</span>])}
        />
      </Block>
      <Block title="Motion tokens">
        <Table
          head={['Token', 'Value', 'Use']}
          rows={[
            [<Code>--dur-fast</Code>, '150ms', '색 변화, 눌림'],
            [<Code>--dur-base</Code>, '300ms', '호버 기본, 밑줄, 이미지 교체'],
            [<Code>--dur-slow</Code>, '600ms', 'Gloss Sweep, 이미지 확대, 메뉴'],
            [<Code>--dur-reveal</Code>, '900ms', '스크롤 등장 (GSAP, STEP 05)'],
            [<Code>--ease-expo</Code>, 'cubic-bezier(.16,1,.3,1)', '기본 이징 — 빠르게 시작해 부드럽게 정지'],
            [<Code>--ease-io</Code>, 'cubic-bezier(.65,0,.35,1)', '화면 전환, 커튼'],
          ]}
        />
      </Block>
      <Block title="Library split" note="STEP 01 결정 사항">
        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          <div className="grid content-start gap-2 bg-bg p-6">
            <p className="t-h3 text-pink">CSS</p>
            <p className="text-fg-muted">호버, 포커스, 눌림, Gloss Sweep, 밑줄, 로딩 — 상태가 단순한 마이크로 인터랙션</p>
          </div>
          <div className="grid content-start gap-2 bg-bg p-6">
            <p className="t-h3 text-pink">Motion</p>
            <p className="text-fg-muted">모달·메뉴·검색 패널 등장/퇴장, 필터 밑줄 layout 이동. GSAP는 STEP 05 스크롤 연출에서 도입</p>
          </div>
        </div>
      </Block>
      <Block title="Reduced motion">
        <p className="t-body max-w-[64ch] text-fg-muted">
          OS의 ‘동작 줄이기’가 켜져 있으면 CSS 전환·애니메이션은 즉시 완료되고, Motion은 MotionConfig reducedMotion=&quot;user&quot;로 위치 이동을 생략해요.
        </p>
      </Block>
    </DocSection>
  )
}

/* ---------------------------------- 08 ---------------------------------- */

function ResponsiveSection() {
  const rules = [
    ['레이아웃 재설계', '축소가 아닌 재배치. 비대칭 스플릿은 Laptop 미만에서 세로 스택'],
    ['콘텐츠 우선순위', 'Mobile에서는 제목 → 이미지 → 설명 → 액션 순서. 장식 요소는 숨김'],
    ['가로 스크롤', 'Desktop은 GSAP pin, Tablet·Mobile은 네이티브 스와이프 + scroll-snap'],
    ['터치 타깃', '버튼·칩·아이콘 버튼 최소 44×44px'],
    ['타이포', 'clamp()로 유동 변화. 대형 제목은 넘쳐도 텍스트가 잘리지 않게 break-words'],
    ['내비게이션', 'Laptop 이상 가로 메뉴, 그 미만 풀스크린 메뉴'],
    ['호버 의존 금지', '호버로만 보이는 정보(셰이드 칩 등)는 포커스·상세에서도 확인 가능'],
    ['모션', 'Mobile에서 커서·패럴랙스 제거, 등장 애니메이션 거리 축소'],
    ['이미지', 'width/height + aspect-ratio로 CLS 방지, focal로 기기별 크롭 위치 지정'],
    ['입력', '입력창 글자 16px 이상 → iOS 자동 확대 방지'],
  ]
  return (
    <DocSection id="responsive" index="08" surface="pink" title="Responsive rules" description="화면 크기마다 레이아웃을 다시 설계한다는 원칙.">
      <ol className="grid gap-px border-2 border-line-strong bg-line-strong md:grid-cols-2">
        {rules.map(([t, d], i) => (
          <li key={t} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 bg-bg p-5">
            <span className="t-num font-display text-3xl leading-none">{String(i + 1).padStart(2, '0')}</span>
            <div className="grid gap-1">
              <p className="font-heading font-bold">{t}</p>
              <p className="text-sm">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </DocSection>
  )
}
