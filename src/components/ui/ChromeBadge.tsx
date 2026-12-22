import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** 크롬 메탈릭 라벨: 이슈 번호·컬렉션 태그 전용 (넓은 면적 사용 금지) */
export function ChromeBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'chrome inline-flex min-h-7 items-center rounded-full px-3 font-heading text-[0.6875rem] font-semibold uppercase tracking-[0.12em]',
        className,
      )}
    >
      {children}
    </span>
  )
}
