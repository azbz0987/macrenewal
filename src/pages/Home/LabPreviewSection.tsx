import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { LAB_FINISHES, type LabFinish } from '@/data/home'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { CategoryButton } from '@/components/ui/CategoryButton'
import { RevealLines } from '@/components/ui/RevealLines'
import { SmartImage } from '@/components/ui/SmartImage'

/** Beauty Lab 미리보기: 질감을 고르면 실제 텍스처·발색 사진 세 장이 바뀌고, 선택값을 들고 Lab으로 이동 */
export function LabPreviewSection() {
  const [finish, setFinish] = useState(LAB_FINISHES[0])
  const [look, setLook] = useState(finish.looks[0])

  const selectFinish = (next: LabFinish) => {
    setFinish(next)
    setLook(next.looks[0])
  }

  return (
    <section data-surface="light" aria-labelledby="lab-title" className="section">
      <div className="container-gl grid-12 gap-y-10">
        <div className="grid content-start gap-8 lg:col-span-4! lg:content-between">
          <div className="grid gap-6">
            <h2 id="lab-title" data-reveal="lines" className="t-h1">
              <RevealLines lines={['Mix it', 'in the lab']} />
            </h2>
            <p data-reveal="fade" className="t-body max-w-[36ch] text-fg-muted">
              질감을 고르고 발색을 비교해 보세요
              <br />
              같은 레드도 질감 따라 달라 보여요
            </p>
          </div>
          <div className="grid gap-8">
            <div role="group" aria-label="피니시 선택" className="flex flex-wrap gap-2">
              {LAB_FINISHES.map((f) => (
                <CategoryButton key={f.id} label={f.label} selected={f.id === finish.id} onClick={() => selectFinish(f)} />
              ))}
            </div>
            <div className="max-lg:hidden">
              <LabLink look={look.id} finish={finish.id} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-8!">
          <div data-reveal="mask" className="relative isolate aspect-[4/5] overflow-hidden md:aspect-[3/2]">
            <AnimatePresence initial={false}>
              <motion.div
                key={look.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <SmartImage image={look.image} sizes="(min-width: 1024px) 60vw, 100vw" />
              </motion.div>
            </AnimatePresence>
            <p aria-live="polite" className="absolute bottom-4 left-4 bg-paper px-4 py-3 text-ink md:bottom-6 md:left-6">
              <span className="t-h3 block">{look.name}</span>
              <span className="t-caption">{look.note}</span>
            </p>
          </div>

          <div role="group" aria-label="발색 선택" className="mt-2 flex h-28 gap-2 md:h-36">
            {finish.looks.map((l) => {
              const selected = l.id === look.id
              return (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setLook(l)}
                  className={cn(
                    'relative min-w-0 basis-0 overflow-hidden transition-[flex-grow] duration-500 ease-out focus-visible:z-[1]',
                    selected ? 'grow-[2]' : 'grow hover:grow-[1.4]',
                  )}
                >
                  <SmartImage image={{ ...l.image, alt: '' }} sizes="(min-width: 1024px) 30vw, 50vw" />
                  <span className="sr-only">{l.name}</span>
                  {selected && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-red" />}
                </button>
              )
            })}
          </div>

          <div className="mt-8 lg:hidden">
            <LabLink look={look.id} finish={finish.id} />
          </div>
        </div>
      </div>
    </section>
  )
}

function LabLink({ look, finish }: { look: string; finish: string }) {
  return (
    <Button to={`/beauty-lab?finish=${finish}&look=${look}`} size="lg" icon={<ArrowRight className="size-5" />}>
      Enter Beauty Lab
    </Button>
  )
}
