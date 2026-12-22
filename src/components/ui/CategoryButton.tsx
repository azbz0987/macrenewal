import { cn } from '@/lib/cn'

type CategoryButtonProps = {
  label: string
  selected: boolean
  onClick: () => void
  count?: number
  /** 컬러 스와치 (셰이드·컬렉션 필터용) */
  swatch?: string
  className?: string
}

/** 필 형태 토글 버튼 (Collection 카테고리, Beauty Lab 부위 선택). aria-pressed로 상태 전달 */
export function CategoryButton({ label, selected, onClick, count, swatch, className }: CategoryButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'pressable inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border-2 px-4 font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 ease-out',
        selected
          ? 'border-line-strong bg-fg text-bg'
          : 'border-line bg-transparent text-fg hover:border-line-strong hover:bg-hover-surface',
        className,
      )}
    >
      {swatch && (
        <span
          aria-hidden="true"
          className="size-3.5 rounded-full ring-1 ring-current/30"
          style={{ background: swatch }}
        />
      )}
      {label}
      {count !== undefined && (
        <span className={cn('t-num text-[0.6875rem] tracking-normal', selected ? 'opacity-70' : 'text-fg-muted')}>
          {count}
        </span>
      )}
    </button>
  )
}
