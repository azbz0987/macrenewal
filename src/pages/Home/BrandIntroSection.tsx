import { getImage } from '@/lib/images'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { RevealLines } from '@/components/ui/RevealLines'
import { TextLink } from '@/components/ui/TextLink'

const MAIN = getImage('collection-heat-wave', 'tall')
const SUB = getImage('model-pink-wind-hair', 'tall', { focal: '50% 70%' })

/** 브랜드 소개: 대형 타이틀이 세로 화보를 가로질러 겹치는 에디토리얼 레이아웃 */
export function BrandIntroSection() {
  return (
    <section id="intro" data-surface="light" aria-labelledby="intro-title" className="section scroll-mt-[calc(var(--header-h)*-1)] overflow-hidden lg:pb-[calc(var(--section-y)+7vw)]">
      <div className="container-gl grid-12">
        <ParallaxImage
          image={MAIN}
          sizes="(min-width: 1024px) 42vw, 80vw"
          className="ratio-tall row-start-1 col-start-2! md:col-start-3! lg:col-span-5! lg:col-start-5!"
        />

        <h2
          id="intro-title"
          data-reveal="lines"
          className="t-display z-[1] row-start-1 -mb-[27vw] self-end md:-mb-[14vw] max-md:text-[25vw] md:text-[19vw] lg:-mb-[7vw] lg:text-[min(16vw,17.5rem)]"
        >
          <RevealLines lines={['Color outside', 'the lines']} lineClassName={[undefined, 'lg:text-right']} />
        </h2>

        <div
          data-reveal="fade"
          className="mt-[calc(27vw+2rem)] grid content-start gap-5 md:mt-[calc(14vw+2.5rem)] md:col-span-5! md:col-start-4! lg:col-span-3! lg:col-start-10! lg:row-start-1 lg:mt-0 lg:self-start lg:pl-4 lg:pt-10"
        >
          <p className="t-ko-heading text-balance text-[clamp(1.5rem,1.2rem+0.9vw,2rem)]!">선 밖으로 번진 색이 더 솔직하다</p>
          <p className="t-body text-fg-muted">
            립을 볼에 바르고, 섀도를 눈썹까지 올려도 좋아요
          </p>
          <p className="t-body text-fg-muted">
            메이크업을 마음대로 즐기는 사람들의 룩과 제품을 GLOSSY에서 만나보세요
          </p>
          <TextLink to="/about" arrow>
            Read our story
          </TextLink>
        </div>

        <ParallaxImage
          image={SUB}
          sizes="(min-width: 1024px) 24vw, 45vw"
          className="ratio-portrait mt-10 col-span-2! md:col-span-3! md:row-start-2 md:mt-[calc(14vw+2.5rem)] lg:col-span-3! lg:col-start-1! lg:row-start-1 lg:mt-10 lg:self-start"
        />
      </div>
    </section>
  )
}
