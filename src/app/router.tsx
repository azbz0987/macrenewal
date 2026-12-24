import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Loading } from '@/components/ui/Loading'
import { RootLayout, type RouteHandle } from './RootLayout'
import Home from '@/pages/Home/Home'
import { ComingSoon } from '@/pages/ComingSoon'

const Styleguide = lazy(() => import('@/pages/Styleguide/Styleguide'))

const withSuspense = (node: ReactNode) => <Suspense fallback={<Loading variant="page" />}>{node}</Suspense>
const dark: RouteHandle = { headerTone: 'dark' }
const red: RouteHandle = { headerTone: 'red' }

/**
 * - /: HOME (STEP 04)
 * - /styleguide: 디자인 시스템 확인용
 * - 나머지 페이지는 이후 단계에서 제작 → 지금은 ComingSoon (내비·링크가 실제로 동작하도록)
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home />, handle: red },
      { path: '/styleguide', element: withSuspense(<Styleguide />), handle: dark },
      { path: '/collection', element: <ComingSoon page="Collection" />, handle: dark },
      { path: '/collection/:slug', element: <ComingSoon page="Product detail" />, handle: dark },
      { path: '/editorial', element: <ComingSoon page="Editorial" />, handle: dark },
      { path: '/editorial/:slug', element: <ComingSoon page="Editorial detail" />, handle: dark },
      { path: '/beauty-lab', element: <ComingSoon page="Beauty Lab" />, handle: dark },
      { path: '/about', element: <ComingSoon page="About" />, handle: dark },
      { path: '*', element: <ComingSoon page="404" notFound />, handle: dark },
    ],
  },
], { basename: import.meta.env.BASE_URL })
