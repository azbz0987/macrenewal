import { useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap, MOTION_LG, MOTION_OK, MOTION_POINTER, useGSAP } from '@/lib/gsap'
import { getImage } from '@/lib/images'
import { Button } from '@/components/ui/Button'
import { RevealLines } from '@/components/ui/RevealLines'
import { SmartImage } from '@/components/ui/SmartImage'

const CAMPAIGN = getImage('hero-home-wet-gloss', 'hero-poster')

/**
 * 캠페인 히어로
 * - Laptop+: 좌우 분할. 왼쪽 오렌지→핑크 배경에 카피와 GLOSSY, 오른쪽에 잘리지 않은 세로 사진
 * - 그 이하: 사진 → 경계에 걸친 GLOSSY → 같은 배경의 카피 블록
 */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          // 첫 프레임부터 이미지 일부가 보이도록 절반쯤 열린 상태에서 시작
          .fromTo(
            '[data-hero-mask]',
            { clipPath: 'inset(0% 0% 52% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' },
          )
          .from('[data-hero-img]', { scale: 1.35, duration: 2 }, 0.1)
          .from('[data-hero-letter]', { yPercent: 115, duration: 1.2, stagger: 0.07 }, 0.75)
          .from('[data-line]', { yPercent: 105, duration: 1, stagger: 0.09 }, 1.1)
          .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 1.35)
      })

      // 고정된 히어로 위로 다음 섹션이 덮임
      mm.add(MOTION_LG, () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true, pin: true, pinSpacing: false },
          })
          .to('[data-hero-title]', { yPercent: -18 }, 0)
          .to('[data-hero-copy]', { y: -80 }, 0)
      })

      mm.add(MOTION_POINTER, () => {
        const opts = { duration: 0.9, ease: 'power3.out' }
        const titleX = gsap.quickTo('[data-hero-title]', 'x', opts)
        const onMove = (e: PointerEvent) => {
          const dx = e.clientX / window.innerWidth - 0.5
          titleX(dx * 20)
        }
        const el = ref.current
        el?.addEventListener('pointermove', onMove)
        return () => el?.removeEventListener('pointermove', onMove)
      })
    },
    { scope: ref },
  )

  const scrollToIntro = () => {
    const smooth = window.matchMedia(MOTION_OK).matches
    document.getElementById('intro')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <section ref={ref} data-surface="orange" className="relative overflow-hidden bg-[image:var(--campaign-gradient)] lg:h-svh lg:min-h-[36rem]">
      {/* 틀 비율 = 사진 비율(9:17)이라 어느 화면에서도 사진 전체가 보임. 1280px 미만은 헤더 아래에서 시작 */}
      <div
        data-hero-mask
        className="relative mx-auto mt-[var(--header-h)] aspect-[9/17] overflow-hidden md:h-[76svh] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:h-[calc(100%-var(--header-h))] lg:max-w-[47%] min-[80rem]:h-full"
      >
        <div data-hero-img className="size-full">
          <SmartImage image={CAMPAIGN} priority sizes="(max-width: 767px) 100vw, 54svh" />
        </div>
      </div>

      <h1
        data-hero-title
        className="relative z-[1] -mt-[0.43em] overflow-clip text-center font-display text-[42vw] leading-[0.86] text-paper lg:absolute lg:inset-x-0 lg:-bottom-[0.08em] lg:mt-0 lg:pl-[max(var(--gutter-x),calc((100%-var(--content-max))/2))] lg:text-left lg:text-[min(43svh,29vw)]"
      >
        <span className="sr-only">GLOSSY</span>
        <span aria-hidden="true" className="inline-flex">
          {[...'GLOSSY'].map((char, i) => (
            <span key={i} data-hero-letter className="inline-block">
              {char}
            </span>
          ))}
        </span>
      </h1>

      <div
        data-hero-copy
        className="container-gl relative z-[2] grid gap-5 pb-14 pt-5 md:grid-cols-2 md:gap-x-8 lg:absolute lg:inset-x-0 lg:top-[calc(var(--header-h)+4svh)] lg:block lg:p-0"
      >
        <p className="t-h2 lg:text-[min(5.6vw,10svh)]">
          <RevealLines lines={['Beauty is', 'an attitude.']} />
        </p>
        <div className="grid justify-items-start gap-6 lg:mt-[2.4svh] lg:gap-[3svh]">
          <p data-hero-fade className="t-body max-w-[34ch]">
            정답 없는 뷰티를 기록하는 컬처 플랫폼
            <br />
            색은 더 크게, 광택은 더 뻔뻔하게
          </p>
          <div data-hero-fade className="flex items-center gap-3">
            <Button to="/collection" size="lg" icon={<ArrowRight className="size-5" />}>
              Explore collection
            </Button>
            <button
              type="button"
              onClick={scrollToIntro}
              className="pressable grid size-14 place-items-center rounded-full border-2 border-current transition-colors duration-300 hover:bg-paper hover:text-ink"
            >
              <ArrowDown aria-hidden="true" className="scroll-cue size-5" />
              <span className="sr-only">다음 섹션으로 스크롤</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
