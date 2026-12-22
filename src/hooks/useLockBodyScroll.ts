import { useEffect } from 'react'

/** 오버레이가 열린 동안 페이지 스크롤 잠금 (스크롤바 폭만큼 보정해 레이아웃 흔들림 방지) */
export function useLockBodyScroll(active: boolean) {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    const scrollbar = window.innerWidth - root.clientWidth
    const prevOverflow = root.style.overflow
    const prevPadding = root.style.paddingRight
    root.style.overflow = 'hidden'
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`
    return () => {
      root.style.overflow = prevOverflow
      root.style.paddingRight = prevPadding
    }
  }, [active])
}
