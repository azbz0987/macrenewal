import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary'
type Size = 'md' | 'lg'

type BaseProps = {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; href?: never }
type AsRouterLink = BaseProps & { to: string; href?: never; onClick?: () => void }
type AsAnchor = BaseProps & { href: string; to?: never; onClick?: () => void }

export type ButtonProps = AsButton | AsRouterLink | AsAnchor

const base =
  'gloss pressable inline-flex items-center justify-center gap-2.5 rounded-full font-heading font-semibold uppercase tracking-[0.08em] whitespace-nowrap select-none transition-[background-color,color,border-color] duration-300 ease-out disabled:cursor-not-allowed disabled:after:hidden'

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-[0.8125rem]',
  lg: 'min-h-14 px-8 text-sm',
}

const variants: Record<Variant, string> = {
  primary:
    'bg-[var(--btn-bg)] text-[var(--btn-fg)] hover:bg-[var(--btn-hover-bg)] hover:text-[var(--btn-hover-fg)] active:bg-[var(--btn-active-bg)] disabled:bg-disabled disabled:text-disabled-fg',
  secondary:
    'border-2 border-line-strong bg-transparent text-fg hover:bg-fg hover:text-bg active:bg-fg/85 disabled:border-disabled disabled:text-disabled-fg disabled:bg-transparent',
}

/** Primary / Secondary 공통 버튼. to → 내부 라우트, href → 앵커·외부 링크, 그 외 → <button> */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, fullWidth, className, children } = props
  const classes = cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className)
  const content = (
    <>
      <span className="relative z-[2]">{children}</span>
      {icon && <span className="relative z-[2] -mr-1 inline-flex" aria-hidden="true">{icon}</span>}
    </>
  )

  if ('to' in props && props.to !== undefined) {
    return <Link to={props.to} onClick={props.onClick} className={classes}>{content}</Link>
  }
  if ('href' in props && props.href !== undefined) {
    // 외부 URL만 새 창, #앵커·mailto 등은 현재 창
    const external = /^https?:\/\//.test(props.href)
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        className={classes}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {content}
        {external && <span className="sr-only">(새 창)</span>}
      </a>
    )
  }
  const { variant: _v, size: _s, icon: _i, fullWidth: _f, className: _c, children: _ch, type = 'button', ...rest } =
    props as AsButton
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}
