import type { NavItem, SocialLink } from '@/types/content'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Collection', to: '/collection' },
  { label: 'Editorial', to: '/editorial' },
  { label: 'Beauty Lab', to: '/beauty-lab' },
  { label: 'About', to: '/about' },
]

/** 가상 브랜드라 실제 SNS 계정이 없음 → 제작자 GitHub로 연결 (STEP 01 결정) */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/azbz0987' },
]

export const CONTACT_EMAIL = 'hello@glossy.example'

export const BRAND = {
  name: 'GLOSSY',
  slogan: 'BEAUTY IS AN ATTITUDE.',
  disclaimer: '포트폴리오용 가상 브랜드 · 실존 브랜드와 무관',
}
