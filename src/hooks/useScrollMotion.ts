import { useEffect, type RefObject } from 'react'
import { gsap, MOTION_LG, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * 페이지 공통 스크롤 모션 (GSAP ScrollTrigger). 마크업의 data 속성만으로 동작
 * - data-reveal="lines": 내부 [data-line]이 아래에서 순차 등장
 * - data-reveal="mask" : 이미지가 아래→위로 열림
 * - data-reveal="fade" : 살짝 올라오며 등장
 * - data-parallax      : 상하 여백을 가진 이미지 레이어가 스크롤과 다른 속도로 이동
 * - data-drift="-80"   : 블록 전체가 px만큼 이동 (Laptop 이상)
 * '동작 줄이기' 설정에서는 아무것도 실행하지 않아 콘텐츠가 바로 보임
 */
export function useScrollMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          const scrollTrigger = { trigger: el, start: 'top 85%', once: true }
          switch (el.dataset.reveal) {
            case 'lines':
              gsap.from(el.querySelectorAll('[data-line]'), {
                yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger,
              })
              break
            case 'mask':
              gsap.fromTo(
                el,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger },
              )
              break
            default:
              gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.9, ease: 'expo.out', scrollTrigger })
          }
        })

        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7 },
            { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      })

      mm.add(MOTION_LG, () => {
        gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
          gsap.to(el, {
            y: Number(el.dataset.drift),
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          })
        })
      })
    },
    { scope },
  )

  // 웹폰트 적용 후 높이가 달라지므로 트리거 위치 재계산
  useEffect(() => {
    let alive = true
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh())
    return () => {
      alive = false
    }
  }, [])
}
