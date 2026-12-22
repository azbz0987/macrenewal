import { useId, type FormEvent } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/cn'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
  onSubmit?: (value: string) => void
  placeholder?: string
  label?: string
  size?: 'md' | 'lg'
  autoFocus?: boolean
  className?: string
}

/** 에디토리얼 스타일 검색창: 하단 라인 + 아이콘 + 지우기 버튼. role="search" */
export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search products, shades, stories',
  label = '검색',
  size = 'md',
  autoFocus,
  className,
}: SearchBarProps) {
  const id = useId()
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit?.(value.trim())
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('group relative', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-fg-muted transition-colors group-focus-within:text-fg',
          size === 'lg' ? 'size-7' : 'size-5',
        )}
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        data-autofocus={autoFocus ? '' : undefined}
        autoComplete="off"
        enterKeyHint="search"
        className={cn(
          'w-full appearance-none border-0 border-b-2 border-line bg-transparent text-fg outline-none transition-colors duration-300 placeholder:text-fg-muted/80 focus:border-line-strong focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden',
          size === 'lg'
            ? 'min-h-16 pl-11 pr-12 font-heading text-2xl font-medium tracking-tight md:text-3xl'
            : 'min-h-12 pl-8 pr-11 text-base',
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="pressable absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-fg-muted transition-colors hover:bg-hover-surface hover:text-fg"
        >
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">검색어 지우기</span>
        </button>
      )}
    </form>
  )
}
