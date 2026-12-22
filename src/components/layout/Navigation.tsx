import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/data/site'
import { cn } from '@/lib/cn'

/** 데스크톱 내비게이션 (Laptop 이상). 현재 페이지는 aria-current + 밑줄 고정 */
export function Navigation({ className }: { className?: string }) {
  return (
    <nav aria-label="주요 메뉴" className={className}>
      <ul className="flex flex-wrap items-center gap-x-8 xl:gap-x-10">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'link-draw inline-flex min-h-11 items-center font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-150',
                  isActive ? 'text-fg' : 'text-fg/75 hover:text-fg',
                )
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
