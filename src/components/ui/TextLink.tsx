import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type TextLinkProps = {
  to?: string
  href?: string
  children: ReactNode
  /** 화살표 아이콘 표시 (외부 링크는 ↗ 자동) */
  arrow?: boolean
  className?: string
}

/** 밑줄이 그려지는 텍스트 링크. to → 내부, href → 외부(새 창) */
export function TextLink({ to, href, children, arrow, className }: TextLinkProps) {
  const classes = cn(
    'group inline-flex items-center gap-1.5 font-heading font-semibold text-fg transition-colors duration-150 hover:text-accent-fg',
    className,
  )
  const label = <span className="link-draw pb-0.5">{children}</span>

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {label}
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
        <span className="sr-only">(새 창)</span>
      </a>
    )
  }
  return (
    <Link to={to ?? '/'} className={classes}>
      {label}
      {arrow && (
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
      )}
    </Link>
  )
}
