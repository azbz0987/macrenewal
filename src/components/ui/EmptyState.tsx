import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Button } from './Button'

type EmptyStateProps = {
  title?: string
  description?: ReactNode
  action?: { label: string; onClick: () => void }
  /** 추천 키워드 */
  suggestions?: string[]
  onSuggestion?: (keyword: string) => void
  className?: string
}

/** 검색·필터 결과 없음: 대형 타이포 + 안내 + 초기화 + 추천 키워드 */
export function EmptyState({
  title = 'No match',
  description = '조건에 맞는 결과가 없어요. 필터를 줄이거나 다른 키워드로 찾아보세요.',
  action,
  suggestions,
  onSuggestion,
  className,
}: EmptyStateProps) {
  return (
    <div role="status" className={cn('grid justify-items-start gap-6 border-t-2 border-line-strong py-12 md:py-16', className)}>
      <p className="t-h1 text-accent" aria-hidden="true">
        {title}
      </p>
      <p className="sr-only">{title}</p>
      <p className="t-body-lg max-w-[36ch] text-fg-muted">{description}</p>
      {suggestions && suggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="t-label text-fg-muted">Try</span>
          {suggestions.map((keyword) => (
            <button
              key={keyword}
              type="button"
              onClick={() => onSuggestion?.(keyword)}
              className="link-draw min-h-11 font-heading font-semibold text-fg hover:text-accent-fg"
            >
              {keyword}
            </button>
          ))}
        </div>
      )}
      {action && (
        <Button variant="secondary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
