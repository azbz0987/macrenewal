// 사진 가공 도구
//  - packshot: 흰 배경 제품 컷을 여백과 크기를 맞춰 카드 배경색 위에 올림 (제품 색은 바꾸지 않음)
//  - heroOnBlack: 흰 배경 인물 사진의 배경을 걷어내 검은 히어로에 올림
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
 * 흰 배경 인물 사진에서 배경만 걷어내 검은 히어로에 올림 (얼굴과 색은 그대로, 어두운 부분만 조금 밝게)
 * holes: 귀걸이 안쪽처럼 둘러싸인 배경 위치(잘라낸 뒤 비율) · top·height: 사용할 세로 범위(원본 비율) · lift: 어두운 부분 밝기 · fade: 왼쪽 가장자리 · canvas: 결과 가로/세로 비율
 */
export async function heroOnBlack(input, { top, height, lift, fade, canvas, holes = [] }) {
  const H = 1800
  const PAGE = 17
  const meta = await sharp(input).metadata()
  const { data, info } = await sharp(input)
    .extract({ left: 0, top: Math.round(meta.height * top), width: meta.width, height: Math.floor(meta.height * height) })
    .removeAlpha().resize({ height: H, kernel: 'lanczos3' }).sharpen({ sigma: 1.6, m1: 0.4, m2: 1.6 })
    .raw().toBuffer({ resolveWithObject: true })
  const W = info.width
  const min = (p) => Math.min(data[p * 3], data[p * 3 + 1], data[p * 3 + 2])

  // 가장자리에서 이어지는 흰 영역만 배경으로 봄 (치아·피부 하이라이트는 제외)
  const bg = new Uint8Array(W * H)
  const queue = []
  const visit = (p) => {
    if (!bg[p] && min(p) > 225) {
      bg[p] = 1
      queue.push(p)
    }
  }
  for (let x = 0; x < W; x++) visit(x)
  for (let y = 0; y < H; y++) {
    visit(y * W)
    visit(y * W + W - 1)
  }
  for (const [x, y] of holes) visit(Math.round(y * H) * W + Math.round(x * W))
  while (queue.length) {
    const p = queue.pop()
    const x = p % W
    if (x > 0) visit(p - 1)
    if (x < W - 1) visit(p + 1)
    if (p >= W) visit(p - W)
    if (p < W * (H - 1)) visit(p + W)
  }
  const near = await sharp(Buffer.from(bg.map((v) => v * 255)), { raw: { width: W, height: H, channels: 1 } }).blur(7).extractChannel(0).raw().toBuffer()

  const out = Buffer.alloc(W * H * 4)
  for (let p = 0; p < W * H; p++) {
    const x = (p % W) / W
    const y = Math.floor(p / W) / H
    // 경계에서는 섞여 들어온 흰색만큼 투명하게 하고, 그 흰색을 색에서 뺌
    const edge = clamp(near[p] / 40)
    const cover = bg[p] ? 0 : 1 - edge * clamp((min(p) - 45) / 165)
    const left = clamp(x / fade)
    const alpha = cover * left * left * (3 - 2 * left)
    for (let c = 0; c < 3; c++) {
      const v = cover > 0.02 ? clamp((data[p * 3 + c] - (1 - cover) * 255) / cover / 255) : 0
      const lifted = v ** (1 - (lift * (1 - v)))
      out[p * 4 + c] = Math.round(PAGE + lifted * (255 - PAGE))
    }
    out[p * 4 + 3] = Math.round(255 * alpha * clamp((1 - y) / 0.12))
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extend({ left: Math.max(0, Math.round(H * canvas) - W), background: { r: PAGE, g: PAGE, b: PAGE, alpha: 0 } })
    .png({ compressionLevel: 3 }).toBuffer()
}
