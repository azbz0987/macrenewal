import type { NavItem, SocialLink } from '@/types/content'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Collection', to: '/collection' },
  { label: 'Editorial', to: '/editorial' },
  { label: 'Beauty Lab', to: '/beauty-lab' },
  { label: 'About', to: '/about' },
]

/** 비공식 리디자인이라 브랜드 SNS를 걸지 않음 → 제작자 GitHub로 연결 (STEP 01 결정) */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/azbz0987' },
]

export const CONTACT_EMAIL = 'hello@mac-redesign.example'

export const BRAND = {
  name: 'MAC',
  slogan: 'BEAUTY IS AN ATTITUDE.',
  disclaimer: '포트폴리오용 비공식 리디자인 · M·A·C Cosmetics와 무관한 개인 작업',
}
