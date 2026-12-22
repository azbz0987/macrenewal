import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

/** MAC 워드마크: 공식 로고가 아닌 자체 서체 조판 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="MAC 홈"
      className={cn('inline-flex font-display text-[2rem] leading-none tracking-[0.01em] md:text-[2.25rem]', className)}
    >
      <span aria-hidden="true">MAC</span>
    </Link>
  )
}
