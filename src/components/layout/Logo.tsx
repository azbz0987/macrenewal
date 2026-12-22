import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

/** GLOSSY 워드마크: O 위에 광택 하이라이트 한 점 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="GLOSSY 홈"
      className={cn('inline-flex font-display text-[2rem] leading-none tracking-[0.01em] md:text-[2.25rem]', className)}
    >
      <span aria-hidden="true">
        GL
        <span className="relative inline-block">
          O
          <span className="absolute left-[24%] top-[20%] h-[22%] w-[20%] -rotate-[25deg] rounded-full bg-pink" />
        </span>
        SSY
      </span>
    </Link>
  )
}
