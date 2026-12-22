import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { LAB_FINISHES, LAB_SHADES } from '@/data/home'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { CategoryButton } from '@/components/ui/CategoryButton'
import { RevealLines } from '@/components/ui/RevealLines'
import { SmartImage } from '@/components/ui/SmartImage'

/** Beauty Lab 미리보기: 컬러 × 피니시를 고르면 텍스처가 바로 바뀌고, 선택값을 들고 Lab으로 이동 */
export function LabPreviewSection() {
  const [shade, setShade] = useState(LAB_SHADES[0])
  const [finish, setFinish] = useState(LAB_FINISHES[0])

  return (
    <section data-surface="light" aria-labelledby="lab-title" className="section">
      <div className="container-gl grid-12 gap-y-10">
        <div className="grid content-start gap-8 lg:col-span-4! lg:content-between">
          <div className="grid gap-6">
            <h2 id="lab-title" data-reveal="lines" className="t-h1">
              <RevealLines lines={['Mix it', 'in the lab']} />
            </h2>
            <p data-reveal="fade" className="t-body max-w-[36ch] text-fg-muted">
              컬러와 피니시를 직접 골라보세요
              <br />
              같은 핑크도 질감 따라 달라 보여요
            </p>
          </div>
          <div className="grid gap-8">
            <div role="group" aria-label="피니시 선택" className="flex flex-wrap gap-2">
              {LAB_FINISHES.map((f) => (
                <CategoryButton key={f.id} label={f.label} selected={f.id === finish.id} onClick={() => setFinish(f)} />
              ))}
            </div>
            <div className="max-lg:hidden">
              <LabLink shade={shade.id} finish={finish.id} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-8!">
          <div data-reveal="mask" className="relative isolate aspect-[4/5] overflow-hidden md:aspect-[3/2]">
            <AnimatePresence initial={false}>
              <motion.div
                key={finish.id}
                className="absolute inset-0"
                style={{ filter: `grayscale(1) brightness(${finish.gain})` }}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <SmartImage image={finish.image} sizes="(min-width: 1024px) 60vw, 100vw" />
              </motion.div>
            </AnimatePresence>
            {/* 무채색 텍스처에 선택한 컬러를 곱해 발색 */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply transition-colors duration-500 ease-out"
              style={{ backgroundColor: shade.hex }}
            />
            <p aria-live="polite" className="absolute bottom-4 left-4 bg-paper px-4 py-3 text-ink md:bottom-6 md:left-6">
              <span className="t-h3 block">{shade.name}</span>
              <span className="t-caption">
                {finish.label} · <span className="t-num">{shade.hex}</span>
              </span>
            </p>
          </div>

          <div role="group" aria-label="컬러 선택" className="flex h-24 md:h-28">
            {LAB_SHADES.map((s) => {
              const selected = s.id === shade.id
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setShade(s)}
                  style={{ backgroundColor: s.hex }}
                  className={cn(
                    'relative min-w-0 basis-0 transition-[flex-grow] duration-500 ease-out focus-visible:z-[1] focus-visible:-outline-offset-4 focus-visible:outline-ink',
                    selected ? 'grow-[2.4]' : 'grow hover:grow-[1.5]',
                  )}
                >
                  <span className="sr-only">{s.name}</span>
                  {selected && <span aria-hidden="true" className="absolute bottom-3 left-3 size-3 rounded-full bg-ink" />}
                </button>
              )
            })}
          </div>

          <div className="mt-8 lg:hidden">
            <LabLink shade={shade.id} finish={finish.id} />
          </div>
        </div>
      </div>
    </section>
  )
}

function LabLink({ shade, finish }: { shade: string; finish: string }) {
  return (
    <Button to={`/beauty-lab?shade=${shade}&finish=${finish}`} size="lg" icon={<ArrowRight className="size-5" />}>
      Enter Beauty Lab
    </Button>
  )
}
