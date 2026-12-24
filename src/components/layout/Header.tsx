import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Search, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useScrollHeader } from '@/hooks/useScrollHeader'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { SearchBar } from '@/components/ui/SearchBar'
import { Logo } from './Logo'
import { Navigation } from './Navigation'
import { MobileNavigation } from './MobileNavigation'

type HeaderProps = {
  /** 페이지 최상단 배경 톤: dark·red → 히어로가 검정·레드일 때 흰 글자로 시작 */
  tone?: 'light' | 'dark' | 'red'
}

/**
 * 공통 헤더
 * - 최상단: 투명 / 스크롤: 솔리드 + 하단 라인
 * - 아래로 스크롤 시 숨김, 위로 스크롤 시 노출 (메뉴·검색 열림 중에는 고정)
 * - 검색 패널: 제출 시 /collection?q= 로 이동
 */
export function Header({ tone = 'light' }: HeaderProps) {
  const { scrolled, hidden } = useScrollHeader()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const menuId = useId()
  const searchId = useId()
  const location = useLocation()

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    setSearchOpen(false)
  }, [location.pathname])

  const solid = scrolled || searchOpen
  const surface = solid ? 'light' : tone

  return (
    <>
      <a href="#main" className="skip-link">
        본문 바로가기
      </a>
      <header
        data-surface={surface}
        className={cn(
          'fixed inset-x-0 top-0 z-[var(--z-header)] transition-[transform,background-color,border-color] duration-500 ease-out',
          solid ? 'border-b border-line' : 'border-b border-transparent !bg-transparent',
          hidden && !searchOpen && !menuOpen && '-translate-y-full',
        )}
      >
        <div className="container-gl flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo />
          <Navigation className="mr-auto hidden min-[80rem]:ml-3 min-[80rem]:block" />
          <div className="-mr-2 flex items-center gap-1">
            <button
              type="button"
              aria-expanded={searchOpen}
              aria-controls={searchId}
              onClick={() => setSearchOpen((v) => !v)}
              className="pressable grid size-12 place-items-center rounded-full transition-colors hover:bg-hover-surface"
            >
              {searchOpen ? <X aria-hidden="true" className="size-6" /> : <Search aria-hidden="true" className="size-6" />}
              <span className="sr-only">{searchOpen ? '검색 닫기' : '검색 열기'}</span>
            </button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen(true)}
              className="pressable grid size-12 place-items-center rounded-full transition-colors hover:bg-hover-surface min-[80rem]:hidden"
            >
              <Menu aria-hidden="true" className="size-7" />
              <span className="sr-only">메뉴 열기</span>
            </button>
          </div>
        </div>
        <AnimatePresence>{searchOpen && <SearchPanel id={searchId} onClose={closeSearch} />}</AnimatePresence>
      </header>
      <MobileNavigation id={menuId} open={menuOpen} onClose={closeMenu} />
    </>
  )
}

function SearchPanel({ id, onClose }: { id: string; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, true, onClose)

  return (
    <motion.div
      ref={ref}
      id={id}
      className="overflow-hidden border-t border-line bg-bg"
      initial={{ height: 0 }}
      animate={{ height: 'auto' }}
      exit={{ height: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container-gl grid gap-3 py-8 md:py-12">
        <SearchBar
          size="lg"
          autoFocus
          value={query}
          onChange={setQuery}
          onSubmit={(q) => {
            if (!q) return
            navigate(`/collection?q=${encodeURIComponent(q)}`)
          }}
        />
        <p className="t-caption">Enter로 검색 · Esc로 닫기</p>
      </div>
    </motion.div>
  )
}
