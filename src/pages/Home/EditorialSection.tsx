import { ArrowRight } from 'lucide-react'
import { COVER_STORY, LATEST_ARTICLES, TRENDS } from '@/data/home'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { RevealLines } from '@/components/ui/RevealLines'
import { EditorialCard } from '@/components/cards/EditorialCard'

/** 매거진 섹션: 표지 기사 + 최신 기사 목록 + 메이크업 트렌드 화보 */
export function EditorialSection() {
  return (
    <section data-surface="dark" aria-labelledby="editorial-title" className="section">
      <div className="container-gl">
        <div className="grid gap-6 border-b-2 border-line-strong pb-8 md:grid-cols-[1fr_auto] md:items-end">
          <h2 id="editorial-title" data-reveal="lines" className="t-h1">
            <RevealLines lines={['Beauty editorial']} />
          </h2>
          <div data-reveal="fade">
            <Button to="/editorial" icon={<ArrowRight className="size-4" />}>
              Read editorial
            </Button>
          </div>
        </div>

        <div className="grid-12 gap-y-6 pt-8">
          <div data-reveal="mask" className="lg:col-span-7! xl:col-span-8!">
            <EditorialCard article={COVER_STORY} variant="feature" />
          </div>
          <div className="flex flex-col lg:col-span-5! xl:col-span-4!">
            {LATEST_ARTICLES.map((article) => (
              <EditorialCard key={article.id} article={article} variant="row" className="flex-1" />
            ))}
          </div>
        </div>

        <h3 data-reveal="lines" className="t-h2 mt-[var(--section-y-sm)]">
          <RevealLines lines={['Trends to wear loud']} />
        </h3>
        <ul className="mt-8 grid gap-x-[var(--grid-gap)] gap-y-10 md:grid-cols-[5fr_3fr_4fr] md:items-start">
          {TRENDS.map((trend, i) => (
            <li
              key={trend.id}
              className={cn('grid gap-4', i === 1 && 'max-md:ml-auto max-md:w-3/4 md:pt-32', i === 2 && 'max-md:w-5/6 md:pt-12')}
            >
              <ParallaxImage image={trend.image} sizes="(min-width: 768px) 40vw, 90vw" className="ratio-tall" />
              <div>
                <h4 className="t-h4">{trend.name}</h4>
                <p className="t-body text-fg-muted">{trend.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
