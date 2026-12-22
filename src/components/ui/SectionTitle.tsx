import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { TextLink } from './TextLink'

type SectionTitleProps = {
  /** 매거진 인덱스 (예: '01') */
  index?: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** h1: 페이지 타이틀, h2: 섹션 타이틀 */
  size?: 'h1' | 'h2'
  as?: 'h1' | 'h2' | 'h3'
  align?: 'left' | 'center'
  action?: { label: string; to: string }
  className?: string
}

/** 섹션 제목: 인덱스 + 아이브로 + Bebas 대형 타이틀 + 설명/액션 (Laptop 이상 좌우 분할) */
export function SectionTitle({
  index,
  eyebrow,
  title,
  description,
  size = 'h2',
  as,
  align = 'left',
  action,
  className,
}: SectionTitleProps) {
  const Heading = as ?? size
  const centered = align === 'center'
  const hasAside = Boolean(description || action)

  return (
    <header
      className={cn(
        'grid gap-6',
        hasAside && !centered && 'lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-[var(--grid-gap)]',
        centered && 'justify-items-center text-center',
        className,
      )}
    >
      <div className="min-w-0">
        {(index || eyebrow) && (
          <p className={cn('t-label mb-4 flex items-center gap-3', centered && 'justify-center')}>
            {index && <span className="t-num text-accent-fg">{index}</span>}
            {index && eyebrow && <span aria-hidden="true" className="h-px w-8 bg-current" />}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <Heading className={cn(size === 'h1' ? 't-h1' : 't-h2', 'text-balance')}>{title}</Heading>
      </div>
      {hasAside && (
        <div className={cn('grid gap-5', centered ? 'max-w-xl justify-items-center' : 'max-w-md lg:pb-2')}>
          {description && <p className="t-body text-fg-muted">{description}</p>}
          {action && (
            <TextLink to={action.to} arrow>
              {action.label}
            </TextLink>
          )}
        </div>
      )}
    </header>
  )
}
