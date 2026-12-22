import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ArticleSummary } from '@/types/content'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/format'
import { SmartImage } from '@/components/ui/SmartImage'

type EditorialCardProps = {
  article: ArticleSummary
  /** feature: 이미지 위 타이틀 / standard: 이미지 + 메타 + 타이틀 / row: 리스트형 */
  variant?: 'feature' | 'standard' | 'row'
  className?: string
}

function Meta({ article, className }: { article: ArticleSummary; className?: string }) {
  return (
    <p className={cn('t-label flex flex-wrap items-center gap-x-3 gap-y-1', className)}>
      <span>{article.issue}</span>
      <span aria-hidden="true">/</span>
      <span>{article.topic.replace('-', ' ')}</span>
      <span aria-hidden="true">/</span>
      <span className="t-num">{article.readMinutes} min</span>
    </p>
  )
}

/** 에디토리얼 카드 3종. 카드 전체가 상세 페이지 링크 */
export function EditorialCard({ article, variant = 'standard', className }: EditorialCardProps) {
  const href = `/editorial/${article.slug}`

  if (variant === 'feature') {
    return (
      <Link to={href} className={cn('group relative block overflow-hidden bg-ink text-paper', className)}>
        <div className="zoom-media aspect-[4/5] md:aspect-[3/2]">
          <SmartImage image={article.cover} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 grid gap-4 p-5 md:p-10">
          <Meta article={article} className="text-chrome" />
          <h3 className="t-h2 max-w-[14ch] text-balance transition-colors duration-300 group-hover:text-pink">{article.title}</h3>
          <p className="t-body hidden max-w-[48ch] text-paper/85 md:block">{article.dek}</p>
        </div>
      </Link>
    )
  }

  if (variant === 'row') {
    return (
      <Link
        to={href}
        className={cn(
          'group grid grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-line py-4 transition-colors duration-300 hover:bg-hover-surface md:grid-cols-[8rem_minmax(0,1fr)_auto] md:gap-6 md:px-3 lg:grid-cols-[5.5rem_minmax(0,1fr)_auto] lg:gap-4 xl:grid-cols-[8rem_minmax(0,1fr)_auto]',
          className,
        )}
      >
        <div className="zoom-media ratio-square">
          <SmartImage image={article.cover} />
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Meta article={article} className="gap-x-1.5! text-fg-muted" />
          <h3 className="t-h4 text-balance">{article.title}</h3>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="size-6 text-fg-muted transition-[transform,color] duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-fg"
        />
      </Link>
    )
  }

  return (
    <Link to={href} className={cn('group grid gap-4', className)}>
      <div className="gloss zoom-media ratio-portrait bg-surface">
        <SmartImage image={article.cover} />
      </div>
      <Meta article={article} className="text-fg-muted" />
      <h3 className="t-h3 text-balance">
        <span className="link-draw">{article.title}</span>
      </h3>
      <p className="t-body line-clamp-2 text-fg-muted">{article.dek}</p>
      <p className="t-caption t-num">{formatDate(article.publishedAt)}</p>
    </Link>
  )
}
