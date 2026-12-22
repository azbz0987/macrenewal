import { useEffect, useRef } from 'react'
import { useScrollMotion } from '@/hooks/useScrollMotion'
import { HeroSection } from './HeroSection'
import { BrandIntroSection } from './BrandIntroSection'
import { FeaturedCollectionSection } from './FeaturedCollectionSection'
import { EditorialSection } from './EditorialSection'
import { LabPreviewSection } from './LabPreviewSection'
import { StatementSection } from './StatementSection'

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollMotion(ref)

  useEffect(() => {
    document.title = 'MAC Redesign — Beauty Is an Attitude'
  }, [])

  return (
    <div ref={ref}>
      <HeroSection />
      {/* 히어로가 고정된 동안 이 블록이 위로 덮으며 올라옴 */}
      <div className="relative z-10">
        <BrandIntroSection />
        <FeaturedCollectionSection />
        <EditorialSection />
        <LabPreviewSection />
        <StatementSection />
      </div>
    </div>
  )
}
