import { cn } from '@/lib/cn'

type LoadingProps = {
  /** inline: 버튼·영역 내부 / page: 페이지 단위 / card: 카드 스켈레톤 */
  variant?: 'inline' | 'page' | 'card'
  label?: string
  className?: string
}

/** 로딩 상태. role="status"로 스크린리더에 알림, reduced-motion 시 애니메이션 정지 */
export function Loading({ variant = 'inline', label = 'Loading', className }: LoadingProps) {
  if (variant === 'card') {
    return (
      <div role="status" aria-label={label} className={cn('grid gap-3', className)}>
        <div className="shimmer ratio-product w-full" />
        <div className="shimmer h-4 w-2/3" />
        <div className="shimmer h-4 w-1/3" />
      </div>
    )
  }

  if (variant === 'page') {
    return (
      <div role="status" className={cn('grid min-h-[50vh] place-items-center', className)}>
        <div className="grid justify-items-center gap-5">
          <span
            aria-hidden="true"
            className="chrome grid size-20 place-items-center rounded-full font-display text-5xl leading-none [animation:gl-pulse_1.2s_var(--ease-io)_infinite]"
          >
            G
          </span>
          <span className="t-label text-fg-muted">{label}</span>
        </div>
      </div>
    )
  }

  return (
    <span role="status" className={cn('inline-flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className="size-5 rounded-full border-2 border-line border-t-accent [animation:gl-spin_0.8s_linear_infinite]"
      />
      <span className="t-label">{label}</span>
    </span>
  )
}
