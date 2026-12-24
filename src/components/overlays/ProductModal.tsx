import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import type { ProductDetail } from '@/types/content'
import { cn } from '@/lib/cn'
import { formatPrice } from '@/lib/format'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { Button } from '@/components/ui/Button'
import { ChromeBadge } from '@/components/ui/ChromeBadge'
import { SmartImage } from '@/components/ui/SmartImage'

type ProductModalProps = {
  product: ProductDetail | null
  onClose: () => void
}

/**
 * 제품 퀵뷰 모달
 * - Desktop: 중앙 스플릿 다이얼로그 / Mobile: 하단에서 올라오는 시트
 * - 포커스 트랩 · ESC · 배경 클릭 닫기 · 스크롤 잠금 · 닫으면 카드로 포커스 복귀
 * - 셰이드 선택 → 그 색의 제품 사진으로 전환, "질감 보기"를 누르면 제품 컷 ↔ 질감 컷
 */
export function ProductModal({ product, onClose }: ProductModalProps) {
  // 페이지 섹션의 쌓임 맥락에 갇히지 않도록 body에 렌더링 (헤더보다 위)
  return createPortal(
    <AnimatePresence>
      {product && <ModalContent key={product.id} product={product} onClose={onClose} />}
    </AnimatePresence>,
    document.body,
  )
}

function ModalContent({ product, onClose }: { product: ProductDetail; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const descId = useId()
  const [shadeId, setShadeId] = useState(product.shades[0]?.id)
  const [showTexture, setShowTexture] = useState(false)
  const shade = product.shades.find((s) => s.id === shadeId) ?? product.shades[0]

  // 색상별 제품 컷과 질감 컷을 모두 겹쳐 두고 고른 것만 보여줌
  const views = product.shades.flatMap((s) => [
    { key: s.id, image: s.image ?? product.image },
    ...(s.texture ? [{ key: `${s.id}-texture`, image: s.texture }] : []),
  ])
  const activeView = showTexture && shade?.texture ? `${shade.id}-texture` : shade?.id

  useFocusTrap(panelRef, true, onClose)
  useLockBodyScroll(true)

  // 모바일 시트 여부 (애니메이션 방향 결정)
  const [isSheet, setIsSheet] = useState(() => window.matchMedia('(max-width: 767.98px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767.98px)')
    const onChange = () => setIsSheet(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center md:items-center md:p-8">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--overlay)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className="relative grid max-h-[92dvh] w-full overflow-y-auto overscroll-contain bg-paper text-ink outline-none md:max-h-[min(86dvh,760px)] md:min-h-[min(86dvh,34rem)] md:max-w-5xl md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:overflow-hidden"
        initial={isSheet ? { y: '100%' } : { opacity: 0, y: 40, scale: 0.98 }}
        animate={isSheet ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
        exit={isSheet ? { y: '100%' } : { opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Visual */}
        <div className="relative ratio-square bg-surface md:aspect-auto md:h-full">
          {views.map((v) => (
            <div
              key={v.key}
              aria-hidden={v.key !== activeView}
              className={cn(
                'absolute inset-0 transition-opacity',
                // 새 사진이 위에서 나타난 뒤에 이전 사진을 치움 → 전환 중 빈 배경이 비치지 않음
                v.key === activeView ? 'z-[1] opacity-100 duration-300 ease-out' : 'opacity-0 delay-300 duration-0',
              )}
            >
              <SmartImage
                image={v.image}
                priority={v.key === activeView}
                sizes="(min-width:1024px) 512px, (min-width:768px) 50vw, 100vw"
                className="object-contain!"
              />
            </div>
          ))}
          <ChromeBadge className="absolute left-4 top-4 z-[2]">{product.collection}</ChromeBadge>
          {shade && (
            <motion.div
              key={shade.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 z-[2] flex max-w-[calc(100%-8.5rem)] items-center gap-3 bg-paper px-3 py-2"
            >
              <span className="size-6 shrink-0 rounded-full" style={{ background: shade.hex }} aria-hidden="true" />
              <span className="t-label">
                <span className="t-num">{shade.code}</span> {shade.name}
              </span>
            </motion.div>
          )}
          {shade?.texture && (
            <button
              type="button"
              onClick={() => setShowTexture((on) => !on)}
              className="pressable absolute bottom-4 right-4 z-[2] w-20 border-2 border-paper bg-paper transition-colors hover:text-red md:w-24"
            >
              <span className="relative block aspect-square overflow-hidden">
                <SmartImage image={{ ...((showTexture ? shade.image : shade.texture) ?? product.image), alt: '' }} sizes="96px" className="object-contain!" />
              </span>
              <span className="block pb-1 pt-1.5 text-center text-sm font-semibold leading-none">{showTexture ? '제품 보기' : '질감 보기'}</span>
            </button>
          )}
        </div>

        {/* Info */}
        <div className="grid content-start gap-6 p-6 md:overflow-y-auto md:p-10">
          <div className="grid gap-3 pr-10">
            <p className="t-label text-gray-ink">{product.categoryId}</p>
            <h2 id={titleId} className={product.name.length > 30 ? 't-h3 uppercase' : 't-h2'}>
              {product.name}
            </h2>
            <p className="font-heading text-lg font-semibold">{product.tagline}</p>
          </div>
          <p id={descId} className="t-body whitespace-pre-line text-gray-ink">
            {product.description}
          </p>

          <fieldset className="grid gap-3">
            <legend className="t-label mb-3">
              Shade <span className="t-num text-gray-ink">({product.shades.length})</span>
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {product.shades.map((s) => (
                <label key={s.id} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name={`shade-${product.id}`}
                    value={s.id}
                    checked={s.id === shade?.id}
                    onChange={() => setShadeId(s.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'block size-11 rounded-full ring-offset-2 border border-line transition-[box-shadow,transform] duration-150 peer-focus-visible:ring-3 peer-focus-visible:ring-red peer-checked:ring-2 peer-checked:ring-ink hover:scale-105',
                    )}
                    style={{ background: s.hex }}
                  />
                  <span className="sr-only">
                    {s.code} {s.name}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <dl className="grid grid-cols-2 gap-4 border-t border-[var(--gl-line)] pt-5">
            <div className="grid gap-1">
              <dt className="t-label text-gray-ink">Texture</dt>
              <dd className="font-heading font-semibold">{product.texture}</dd>
            </div>
            <div className="grid gap-1">
              <dt className="t-label text-gray-ink">Price</dt>
              <dd className="t-num font-heading font-semibold">{formatPrice(product.price)}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3">
            <Button to={`/beauty-lab?shade=${shade?.id ?? ''}`} onClick={onClose}>
              Try in Lab
            </Button>
            <Button variant="secondary" to={`/collection/${product.slug}`} onClick={onClose}>
              Full details
            </Button>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="pressable absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-paper text-ink transition-colors hover:bg-ink hover:text-paper md:right-4 md:top-4"
        >
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">닫기</span>
        </button>
      </motion.div>
    </div>
  )
}
