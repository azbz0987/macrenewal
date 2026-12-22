import { useEffect } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

type ComingSoonProps = { page: string; notFound?: boolean }

/** 페이지 제작 전까지 각 라우트가 실제로 동작함을 보여 주는 임시 페이지 (전달된 파라미터 표시) */
export function ComingSoon({ page, notFound }: ComingSoonProps) {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const query = Array.from(params.entries())

  useEffect(() => {
    document.title = `${page} — GLOSSY`
  }, [page])

  return (
    <section data-surface="dark" className="flex min-h-[88svh] items-end pb-[var(--section-y-sm)] pt-[calc(var(--header-h)+4rem)]">
      <div className="container-gl grid gap-8">
        <p className="t-label text-fg-muted">
          {notFound ? 'Page not found' : 'In production'} · <span className="t-num">{pathname}</span>
        </p>
        <h1 className="t-display break-words text-balance">
          {page}
          {!notFound && <span className="text-pink">.</span>}
        </h1>
        <p className="t-body-lg max-w-[44ch] text-fg-muted">
          {notFound
            ? '존재하지 않는 페이지예요. 홈에서 다시 시작할 수 있어요.'
            : '아직 제작 중인 페이지예요. 홈에서 캠페인을 먼저 둘러보세요.'}
        </p>
        {(slug || query.length > 0) && (
          <dl className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-5">
            {slug && (
              <div className="flex gap-2">
                <dt className="t-label text-fg-muted">slug</dt>
                <dd className="t-num font-heading font-semibold">{slug}</dd>
              </div>
            )}
            {query.map(([key, value]) => (
              <div key={key} className="flex gap-2">
                <dt className="t-label text-fg-muted">{key}</dt>
                <dd className="t-num font-heading font-semibold">{value || '—'}</dd>
              </div>
            ))}
          </dl>
        )}
        <div>
          <Button to="/" icon={<ArrowRight className="size-4" />}>
            Back to home
          </Button>
        </div>
      </div>
    </section>
  )
}
