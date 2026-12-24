import { useState } from 'react'
import type { ImageAsset } from '@/types/content'
import { cn } from '@/lib/cn'

type SmartImageProps = {
  image: ImageAsset
  className?: string
  /** 첫 화면 이미지: eager + fetchpriority high */
  priority?: boolean
  sizes?: string
}

/**
 * 공통 이미지
 * - width/height로 비율 확보 → CLS 방지
 * - focal → object-position
 * - avif/webp srcset이 있으면 <picture>로 출력, mobile이 있으면 1024px 미만에서 별도 크롭 사용
 * - 로딩 실패 시 브랜드 대체 이미지 (크롬 M 모노그램)
 */
export function SmartImage({ image, className, priority, sizes }: SmartImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={cn('grid size-full place-items-center bg-surface', className)}
      >
        <span aria-hidden="true" className="chrome grid size-16 place-items-center rounded-full font-display text-4xl text-ink">
          M
        </span>
      </div>
    )
  }

  const img = (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={cn('size-full object-cover', className)}
      style={{ objectPosition: image.focal ?? '50% 50%', backgroundColor: image.color }}
    />
  )

  if (!image.avif) return img
  const small = image.mobile
  return (
    <picture className="contents">
      {small && <source media="(max-width: 1023.98px)" type="image/avif" srcSet={small.avif} sizes={sizes} />}
      {small && <source media="(max-width: 1023.98px)" type="image/webp" srcSet={small.webp} sizes={sizes} />}
      <source type="image/avif" srcSet={image.avif} sizes={sizes} />
      <source type="image/webp" srcSet={image.webp} sizes={sizes} />
      {img}
    </picture>
  )
}
