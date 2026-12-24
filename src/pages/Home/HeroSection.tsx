import { useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap, MOTION_OK, MOTION_POINTER, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/cn'
import { getImage } from '@/lib/images'
import { Button } from '@/components/ui/Button'
import { RevealLines } from '@/components/ui/RevealLines'
import { SmartImage } from '@/components/ui/SmartImage'

const CAMPAIGN = getImage('hero-mac-lipstick-sunlit', 'hero-cutout', { focal: '100% 50%' })

// 인물과 카피를 나란히 두는 폭 (그 아래는 세로로 쌓여 화면보다 길어지므로 고정하지 않음)
const MOTION_SPLIT = `${MOTION_OK} and (min-width: 80rem)`

/**
 * 캠페인 히어로
 * - 인물 사진이 검은 배경에 그대로 이어짐 (사진 테두리 없음)
 * - 1280px 이상: 인물이 화면 높이를 가득 채우고 왼쪽 빈 곳에 카피와 MAC
 * - 그 이하: 인물 → 하단에 걸친 MAC → 카피 블록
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
          .from('[data-hero-img]', { scale: 1.12, duration: 2 }, 0.1)
          .from('[data-hero-letter]', { yPercent: 115, duration: 1.2, stagger: 0.07 }, 0.75)
          .from('[data-line]', { yPercent: 105, duration: 1, stagger: 0.09 }, 1.1)
          .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 1.35)
      })

      // 고정된 히어로 위로 다음 섹션이 덮임
      mm.add(MOTION_SPLIT, () => {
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
    <section ref={ref} data-surface="dark" className="relative overflow-hidden min-[80rem]:h-[var(--hero-h)] min-[80rem]:[--hero-h:min(100svh,64vw)]">
      {/* 사진 왼쪽은 투명하게 비어 있어 카피와 겹치지 않음 */}
      <div
        data-hero-mask
        className="relative aspect-square overflow-hidden md:aspect-[3/2] min-[80rem]:absolute min-[80rem]:right-0 min-[80rem]:top-0 min-[80rem]:h-full"
      >
        {/* 세로로 쌓이는 화면에서는 사진 아래쪽을 검은 배경에 자연스럽게 묻음 */}
        <div data-hero-img className="size-full [mask-image:linear-gradient(#000_70%,transparent)] min-[80rem]:[mask-image:none]">
          <SmartImage image={CAMPAIGN} priority sizes="(max-width: 767px) 150vw, (max-width: 1023px) 100vw, 150svh" />
        </div>
      </div>

      <h1
        data-hero-title
        className="relative z-[1] -mt-[0.36em] md:-mt-[0.25em] overflow-clip text-center font-display text-[72vw] lg:text-[52vw] leading-[0.86] text-paper min-[80rem]:absolute min-[80rem]:inset-x-0 min-[80rem]:-bottom-[0.08em] min-[80rem]:mt-0 min-[80rem]:pl-[max(var(--gutter-x),calc((100%-var(--content-max))/2))] min-[80rem]:text-left min-[80rem]:text-[calc(var(--hero-h)*0.57)]"
      >
        <span className="sr-only">MAC</span>
        <span aria-hidden="true" className="inline-flex">
          {[...'MAC'].map((char, i) => (
            <span key={i} data-hero-letter className={cn('inline-block', char === 'A' && 'text-red')}>
              {char}
            </span>
          ))}
        </span>
      </h1>

      <div
        data-hero-copy
        className="container-gl relative z-[2] grid gap-5 pb-14 pt-5 md:grid-cols-2 md:gap-x-8 min-[80rem]:absolute min-[80rem]:inset-x-0 min-[80rem]:top-[calc(var(--header-h)+var(--hero-h)*0.04)] min-[80rem]:block min-[80rem]:p-0"
      >
        <p className="t-h2 min-[80rem]:text-[calc(var(--hero-h)*0.088)]">
          <RevealLines lines={['Beauty is', 'an attitude.']} />
        </p>
        <div className="grid justify-items-start gap-6 min-[80rem]:mt-[calc(var(--hero-h)*0.024)] min-[80rem]:gap-[calc(var(--hero-h)*0.03)]">
          <p data-hero-fade className="t-body max-w-[34ch]">
            모든 얼굴을 위한 프로 메이크업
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
