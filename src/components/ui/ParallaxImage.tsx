import type { ImageAsset } from '@/types/content'
import { cn } from '@/lib/cn'
import { SmartImage } from './SmartImage'

type ParallaxImageProps = { image: ImageAsset; sizes?: string; className?: string }

/** 마스크로 열리고 스크롤에 따라 안쪽 이미지가 움직이는 프레임. className으로 비율·폭 지정 */
export function ParallaxImage({ image, sizes, className }: ParallaxImageProps) {
  return (
    <div data-reveal="mask" className={cn('relative overflow-hidden', className)}>
      <div data-parallax className="absolute inset-x-0 -inset-y-[9%]">
        <SmartImage image={image} sizes={sizes} />
      </div>
    </div>
  )
}
