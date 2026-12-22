import { useId, useRef, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'

export type FilterTabItem = { id: string; label: string; count?: number }

type FilterTabProps = {
  items: FilterTabItem[]
  value: string
  onChange: (id: string) => void
  label: string
  /** 연결된 결과 영역 id (aria-controls) */
  controls?: string
  className?: string
}

/**
 * 텍스트형 필터 탭 (Editorial 토픽, 시즌 등)
 * - 활성 밑줄이 Motion layoutId로 이동
 * - 방향키 / Home / End 키보드 탐색 (roving tabindex)
 */
export function FilterTab({ items, value, onChange, label, controls, className }: FilterTabProps) {
  const layoutId = useId()
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = items.length - 1
    const next =
      event.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : event.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null
    if (next === null) return
    event.preventDefault()
    refs.current[next]?.focus()
    onChange(items[next].id)
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn('-mx-[var(--gutter-x)] flex gap-6 overflow-x-auto px-[var(--gutter-x)] [scrollbar-width:none] md:mx-0 md:gap-8 md:px-0', className)}
    >
      {items.map((item, index) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[index] = el
            }}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={controls}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              'relative flex min-h-12 shrink-0 items-center gap-1.5 font-heading text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-150',
              selected ? 'text-fg' : 'text-fg-muted hover:text-fg',
            )}
          >
            {item.label}
            {item.count !== undefined && <sup className="t-num text-[0.6875rem] tracking-normal">{item.count}</sup>}
            {selected && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-x-0 bottom-1 h-[3px] bg-accent"
                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
