import { Outlet, ScrollRestoration, useMatches } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export type RouteHandle = { headerTone?: 'light' | 'dark' | 'red' }

/** 전 페이지 공통 셸: 헤더 · 본문 · 푸터. Motion은 OS의 '동작 줄이기' 설정을 따름 */
export function RootLayout() {
  const matches = useMatches()
  const handle = matches[matches.length - 1]?.handle as RouteHandle | undefined

  return (
    <MotionConfig reducedMotion="user">
      <Header tone={handle?.headerTone ?? 'light'} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </MotionConfig>
  )
}
