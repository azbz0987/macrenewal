// 사진 가공 도구
//  - packshot: 흰 배경 제품 컷을 여백과 크기를 맞춰 카드 배경색 위에 올림 (제품 색은 바꾸지 않음)
//  - heroOnBlack: 어두운 배경의 인물 사진을 검은 히어로 배경에 자연스럽게 이어지게 함
import sharp from 'sharp'

const clamp = (v) => Math.min(1, Math.max(0, v))
const CARD = 242 // --gl-light-gray (#F2F2F2)

/** ratio: 결과 [가로, 세로] 비율 · fill: 제품이 차지할 최대 비율 · badge: 위쪽 모서리의 홍보 문구를 지울지 */
export async function packshot(input, { ratio, fill = 0.78, badge = false }) {
  const { data, info } = await sharp(input).flatten({ background: '#fff' }).toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  let [x1, y1, x2, y2] = [W, H, 0, 0]
  for (let p = 0; p < W * H; p++) {
    const x = p % W
    const y = Math.floor(p / W)
    const i = p * 3
    if (badge && (x > W * 0.78 || x < W * 0.28) && y < H * 0.2) data.fill(255, i, i + 3)
    if (Math.min(data[i], data[i + 1], data[i + 2]) < 236) {
      x1 = Math.min(x1, x); x2 = Math.max(x2, x); y1 = Math.min(y1, y); y2 = Math.max(y2, y)
    }
    for (let c = 0; c < 3; c++) data[i + c] = Math.round(Math.min(1, data[i + c] / 252) * CARD)
  }
  const [bw, bh] = [x2 - x1 + 1, y2 - y1 + 1]
  const h = Math.round(Math.max(bh / fill, (bw / fill) * (ratio[1] / ratio[0])))
  const w = Math.round((h * ratio[0]) / ratio[1])
  // 그림자 끝이 잘리지 않도록 원본 전체를 옮겨 붙임
  const [left, top] = [Math.round((w - bw) / 2 - x1), Math.round((h - bh) / 2 - y1)]
  const src = { left: Math.max(0, -left), top: Math.max(0, -top) }
  src.width = Math.min(W - src.left, w - Math.max(0, left))
  src.height = Math.min(H - src.top, h - Math.max(0, top))
  const piece = await sharp(data, { raw: info }).extract(src).png().toBuffer()
  return sharp({ create: { width: w, height: h, channels: 3, background: { r: CARD, g: CARD, b: CARD } } })
    .composite([{ input: piece, left: Math.max(0, left), top: Math.max(0, top) }])
    .png({ compressionLevel: 3 }).toBuffer()
}

/**
 * 어두운 배경의 인물을 히어로의 검은 배경(#111111)에 이어 붙임
 * top·height: 쓸 세로 범위 · black: 검은색으로 볼 밝기 · fade: 왼쪽을 투명하게 푸는 폭
 * lip: 입술 영역 [x1, y1, x2, y2] 을 브랜드 레드 쪽으로 보정 · canvas: 결과 가로세로 비율 (남는 왼쪽은 투명)
 */
export async function heroOnBlack(input, { top, height, black, fade, lip, canvas }) {
  const meta = await sharp(input).metadata()
  const { data, info } = await sharp(input)
    .extract({ left: 0, top: Math.round(meta.height * top), width: meta.width, height: Math.floor(meta.height * height) })
    .resize({ height: 1600 }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const PAGE = 17
  const out = Buffer.alloc(W * H * 4)
  for (let p = 0; p < W * H; p++) {
    const x = (p % W) / W
    const y = Math.floor(p / W) / H
    let px = [0, 1, 2].map((c) => {
      const v = data[p * 3 + c]
      const lift = v < black + PAGE ? PAGE : Math.max(0, PAGE - (v - black - PAGE) * 0.35)
      return Math.max(PAGE, ((v - black) * 255 * 1.04) / (255 - black) + lift)
    })
    const [x1, y1, x2, y2] = lip
    const d = Math.hypot((x - (x1 + x2) / 2) / ((x2 - x1) / 2), (top + y * height - (y1 + y2) / 2) / ((y2 - y1) / 2))
    const m = clamp((1 - d) / 0.2) * clamp(((px[0] - px[1]) / px[0] - 0.3) / 0.12)
    if (m) {
      const red = [px[0] * 0.98, px[1] * 0.42, px[2] * 0.5]
      px = px.map((v, c) => v * (1 - m) + red[c] * m)
    }
    const a = clamp(x / fade) * clamp(y / 0.05)
    for (let c = 0; c < 3; c++) out[p * 4 + c] = Math.min(255, Math.round(px[c]))
    out[p * 4 + 3] = Math.round(255 * a * a * (3 - 2 * a))
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extend({ left: Math.max(0, Math.round(H * canvas) - W), background: { r: PAGE, g: PAGE, b: PAGE, alpha: 0 } })
    .png({ compressionLevel: 3 }).toBuffer()
}
