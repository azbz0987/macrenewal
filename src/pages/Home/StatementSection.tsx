import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { getImage } from '@/lib/images'
import { SmartImage } from '@/components/ui/SmartImage'

const BACKGROUND = getImage('bg-red-gloss-paint', 'wide')

/** 풀스크린 슬로건: 좁은 창에서 화면 전체로 열리고, 세 줄이 서로 다른 방향으로 흐름 */
export function StatementSection() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-frame]',
          { clipPath: 'inset(18% 14% 18% 14%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top 10%', scrub: true } },
        )
        gsap.fromTo(
          '[data-statement-bg]',
          { scale: 1.3 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
        gsap.utils.toArray<HTMLElement>('[data-shift]').forEach((el) => {
          const from = Number(el.dataset.shift)
          gsap.fromTo(
            el,
            { xPercent: from },
            { xPercent: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: 0.5 } },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} data-surface="light" className="overflow-hidden">
      <div data-frame className="relative flex min-h-svh items-center overflow-hidden">
        <div data-statement-bg className="absolute inset-0">
          <SmartImage image={BACKGROUND} sizes="(max-width: 1023px) 200vw, 130vw" />
        </div>
        <h2 className="relative w-full px-[var(--gutter-x)] font-display text-[27vw] uppercase leading-[0.82] text-ink lg:text-[min(26vw,37svh)]">
          <span data-shift="-30" className="block">Beauty is</span>{' '}
          <span data-shift="40" className="block text-right lg:pr-[12%]">an</span>{' '}
          <span data-shift="-20" className="block lg:text-right">attitude.</span>
        </h2>
      </div>
    </section>
  )
}
