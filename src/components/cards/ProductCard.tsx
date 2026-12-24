import type { ProductSummary } from '@/types/content'
import { cn } from '@/lib/cn'
import { formatPrice } from '@/lib/format'
import { SmartImage } from '@/components/ui/SmartImage'
import { ChromeBadge } from '@/components/ui/ChromeBadge'

type ProductCardProps = {
  product: ProductSummary
  /** 비대칭 그리드용 크기: lg 2:3 · md 3:4 · sm 1:1 */
  size?: 'lg' | 'md' | 'sm'
  onQuickView: (product: ProductSummary) => void
  className?: string
}

const ratio = { lg: 'ratio-tall', md: 'ratio-product', sm: 'ratio-square' } as const

/**
 * 제품 카드
 * - 호버: 메인 → 텍스처 이미지 교체 + 확대 + 셰이드 칩 등장 + Gloss Sweep
 * - 카드 전체가 퀵뷰 버튼 (stretched button) → 키보드·스크린리더 대응
 */
export function ProductCard({ product, size = 'md', onQuickView, className }: ProductCardProps) {
  const visibleShades = product.shades.slice(0, 5)
  const more = product.shades.length - visibleShades.length

  return (
    <article className={cn('group relative grid gap-4', className)}>
      <div className={cn('gloss zoom-media relative bg-surface', ratio[size])}>
        <SmartImage image={product.image} className="absolute inset-0" sizes="(min-width:1024px) 33vw, 50vw" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <SmartImage image={product.hoverImage} sizes="(min-width:1024px) 33vw, 50vw" />
        </div>
        <ChromeBadge className="absolute left-3 top-3 z-[2]">{product.collection}</ChromeBadge>
        <ul
          aria-label={`${product.shades.length}개 셰이드`}
          className="absolute bottom-3 left-3 z-[2] flex translate-y-2 items-center gap-1.5 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
        >
          {visibleShades.map((shade) => (
            <li key={shade.id} className="size-4 rounded-full ring-2 ring-paper" style={{ background: shade.hex }}>
              <span className="sr-only">{shade.name}</span>
            </li>
          ))}
          {more > 0 && <li className="t-num ml-1 text-xs font-semibold text-ink">+{more}</li>}
        </ul>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1">
        <h3 className="t-h4 uppercase transition-colors duration-150 group-hover:text-accent-fg">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left after:absolute after:inset-0 after:z-[3] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-[var(--focus)]"
          >
            {product.name}
            <span className="sr-only"> 빠르게 보기</span>
          </button>
        </h3>
        <p className="t-num font-heading text-sm font-semibold">{formatPrice(product.price)}</p>
        <p className="t-caption col-span-2">
          <span className="t-num">{product.shades.length}</span> shades · {product.categoryId.toUpperCase()}
        </p>
      </div>
    </article>
  )
}
