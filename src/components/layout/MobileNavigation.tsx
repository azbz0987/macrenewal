import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { BRAND, NAV_ITEMS, SOCIAL_LINKS } from '@/data/site'
import { cn } from '@/lib/cn'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { TextLink } from '@/components/ui/TextLink'
import { Logo } from './Logo'

type MobileNavigationProps = {
  open: boolean
  onClose: () => void
  id: string
}

/**
 * 모바일·태블릿 풀스크린 메뉴
 * - 검정 패널이 위에서 내려오고 링크가 순차 등장
 * - 포커스 트랩, ESC, 라우트 이동 시 자동 닫힘
 */
export function MobileNavigation({ open, onClose, id }: MobileNavigationProps) {
  return <AnimatePresence>{open && <Panel id={id} onClose={onClose} />}</AnimatePresence>
}

function Panel({ id, onClose }: { id: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const initialPath = useRef(location.pathname + location.search)

  useFocusTrap(ref, true, onClose)
  useLockBodyScroll(true)

  useEffect(() => {
    if (location.pathname + location.search !== initialPath.current) onClose()
  }, [location, onClose])

  return (
    <motion.div
      ref={ref}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="메뉴"
      data-surface="dark"
      className="fixed inset-0 z-[var(--z-overlay)] flex flex-col overflow-y-auto"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
    >
      <div className="container-gl flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <Logo onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          className="pressable -mr-2 grid size-12 place-items-center rounded-full transition-colors hover:bg-surface"
        >
          <X aria-hidden="true" className="size-7" />
          <span className="sr-only">메뉴 닫기</span>
        </button>
      </div>

      <nav aria-label="주요 메뉴" className="container-gl flex flex-1 flex-col justify-center py-10">
        <ul className="grid gap-1">
          {NAV_ITEMS.map((item, i) => (
            <motion.li
              key={item.to}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group flex items-baseline gap-4 py-1 font-display text-[clamp(3.5rem,14vw,6.5rem)] uppercase leading-[0.95] transition-colors duration-150',
                    isActive ? 'text-pink' : 'text-paper hover:text-pink',
                  )
                }
              >
                <span className="t-num font-heading text-[1.0625rem] font-semibold text-chrome">0{i + 1}</span>
                {item.label}
              </NavLink>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="container-gl flex flex-wrap items-center justify-between gap-4 border-t border-line py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="t-label text-fg-muted">{BRAND.slogan}</p>
        <div className="flex gap-6">
          {SOCIAL_LINKS.map((s) => (
            <TextLink key={s.href} href={s.href}>
              {s.label}
            </TextLink>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
