import type { ImageAsset } from '@/types/content'
import { cn } from '@/lib/cn'
import { SmartImage } from './SmartImage'

type ParallaxImageProps = { image: ImageAsset; sizes?: string; className?: string }

/** 마스크로 열리는 이미지 프레임. 사진이 잘리지 않도록 확대 여백 없이 표시. className으로 비율·폭 지정 */
export function ParallaxImage({ image, sizes, className }: ParallaxImageProps) {
  return (
    <div data-reveal="mask" className={cn('relative overflow-hidden', className)}>
      <SmartImage image={image} sizes={sizes} className="absolute inset-0" />
    </div>
  )
}
