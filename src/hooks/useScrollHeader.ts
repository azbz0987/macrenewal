import { useEffect, useState } from 'react'

/**
 * 헤더 상태
 * - scrolled: 맨 위를 벗어났는지 (투명 → 솔리드)
 * - hidden: 아래로 스크롤 중이면 숨기고, 위로 올리면 다시 노출
 */
export function useScrollHeader(threshold = 80) {
  const [state, setState] = useState({ scrolled: false, hidden: false })

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY
      setState((prev) => {
        const scrolled = y > 8
        let hidden = prev.hidden
        if (y < threshold) hidden = false
        else if (delta > 6) hidden = true
        else if (delta < -6) hidden = false
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }
      })
      lastY = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [threshold])

  return state
}
