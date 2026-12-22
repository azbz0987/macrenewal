import { BRAND, CONTACT_EMAIL, NAV_ITEMS, SOCIAL_LINKS } from '@/data/site'
import { TextLink } from '@/components/ui/TextLink'

/** 공통 푸터: 메뉴 · SNS · 연락처 · 화면 폭 워드마크 · 비공식 작업 표기 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer data-surface="dark" className="overflow-hidden pt-[var(--section-y-sm)]">
      <div className="container-gl grid-12 gap-y-12">
        <div className="lg:col-span-5">
          <p className="t-h2 max-w-[10ch]">{BRAND.slogan}</p>
        </div>

        <nav aria-label="푸터 메뉴" className="md:col-span-3 lg:col-start-7 lg:col-span-2">
          <h2 className="t-label mb-5 text-fg-muted">Menu</h2>
          <ul className="grid gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <TextLink to={item.to}>{item.label}</TextLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-2">
          <h2 className="t-label mb-5 text-fg-muted">Social</h2>
          <ul className="grid gap-2">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.href}>
                <TextLink href={s.href}>{s.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 lg:col-span-2">
          <h2 className="t-label mb-5 text-fg-muted">Contact</h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link-draw break-all font-heading font-semibold hover:text-accent-fg">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="mt-[var(--section-y-sm)] select-none text-center font-display text-[46vw] leading-[0.78] tracking-[-0.01em] text-paper"
      >
        M<span className="text-pink">A</span>C
      </p>

      <div className="container-gl flex flex-wrap justify-between gap-3 border-t border-line py-6">
        <p className="t-caption">
          © <span className="t-num">{year}</span> MAC Redesign
        </p>
        <p className="t-caption">{BRAND.disclaimer}</p>
      </div>
    </footer>
  )
}
