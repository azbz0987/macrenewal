import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ProductDetail } from '@/types/content'
import { COLLECTIONS, FEATURED_PRODUCTS } from '@/data/home'
import { Button } from '@/components/ui/Button'
import { RevealLines } from '@/components/ui/RevealLines'
import { ProductCard } from '@/components/cards/ProductCard'
import { ProductModal } from '@/components/overlays/ProductModal'

const { lipstick, powder, foundation, highlighter, retroMatte } = FEATURED_PRODUCTS

/** 대표 컬렉션: 서로 다른 비율의 카드를 좌우 두 단에 어긋나게 배치 */
export function FeaturedCollectionSection() {
  const [product, setProduct] = useState<ProductDetail | null>(null)

  return (
    <section data-surface="light" aria-labelledby="featured-title" className="section">
      <div className="container-gl grid-12 gap-y-12">
        <div className="grid content-start gap-12 lg:col-span-7! lg:gap-20">
          <div className="grid gap-8 lg:pr-[14%]">
            <h2 id="featured-title" data-reveal="lines" className="t-h1">
              <RevealLines lines={['Featured', 'collection']} />
            </h2>
            <p data-reveal="fade" className="t-body-lg max-w-[36ch]">
              레드 립부터 베이스까지, MAC을 대표하는 네 가지 라인
              <br />
              오래 사랑받은 제품부터 만나보세요
            </p>
            <ul data-reveal="fade" className="border-t-2 border-line-strong">
              {COLLECTIONS.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/collection?collection=${c.id}`}
                    className="group flex min-h-14 items-center gap-4 border-b border-line py-3 transition-[background-color,padding] duration-300 ease-out hover:bg-hover-surface hover:px-3"
                  >
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full" style={{ background: c.color }} />
                    <span className="t-h4">{c.name}</span>
                    <span className="t-caption ml-auto hidden text-right md:block">{c.note}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 max-md:ml-auto"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div data-reveal="fade">
              <Button to="/collection" size="lg" icon={<ArrowRight className="size-5" />}>
                View collection
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 items-start gap-x-[var(--grid-gap)] gap-y-10 md:grid-cols-7">
            <div data-reveal="fade" className="col-span-2 md:col-span-4">
              <ProductCard product={powder} size="md" onQuickView={() => setProduct(powder)} />
            </div>
            <div className="col-span-2 grid grid-cols-2 items-start gap-[var(--grid-gap)] md:col-span-3 md:grid-cols-1 md:gap-10 md:pt-24">
              <div data-reveal="fade">
                <ProductCard product={foundation} size="sm" onQuickView={() => setProduct(foundation)} />
              </div>
              <div data-reveal="fade" className="max-md:pt-10">
                <ProductCard product={highlighter} size="sm" onQuickView={() => setProduct(highlighter)} />
              </div>
            </div>
          </div>
        </div>

        <div data-drift="-90" className="grid content-start gap-12 md:max-lg:grid-cols-2 md:max-lg:gap-5 lg:col-span-5! lg:gap-20 lg:pt-28">
          <div data-reveal="fade">
            <ProductCard product={lipstick} size="lg" onQuickView={() => setProduct(lipstick)} />
          </div>
          <div data-reveal="fade" className="max-md:ml-auto max-md:w-2/3 md:max-lg:pt-24 lg:w-3/4">
            <ProductCard product={retroMatte} size="md" onQuickView={() => setProduct(retroMatte)} />
          </div>
        </div>
      </div>

      <ProductModal product={product} onClose={() => setProduct(null)} />
    </section>
  )
}
