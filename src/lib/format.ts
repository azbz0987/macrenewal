const priceFormatter = new Intl.NumberFormat('ko-KR')

/** 표시용 가격 (구매 기능 없음) */
export function formatPrice(value: number): string {
  return `₩${priceFormatter.format(value)}`
}

/** 'YYYY-MM-DD' → '2026.12.15' (UTC 파싱 오차 방지를 위해 문자열 분해) */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${y}.${m}.${d}`
}
