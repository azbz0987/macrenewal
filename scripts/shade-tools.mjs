// 사진 가공 도구
//  - packshot: 흰 배경 제품 컷을 여백과 크기를 맞춰 카드 배경색 위에 올림 (제품 색은 바꾸지 않음)
//  - heroOnBlack: 가로 인물 사진의 왼쪽을 검은 히어로 배경에 이어 붙임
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
 * 가로 인물 사진의 왼쪽을 검은 히어로 배경에 서서히 이어지게 함 (얼굴과 색은 보정하지 않음)
 * left·width: 사용할 가로 범위(원본 비율) · fade: 왼쪽에서 어두워지는 구간 [시작, 끝] · canvas: 결과 가로/세로 비율
 * scale: 결과 높이에서 사진이 차지할 비율 (위에 붙이고, 남는 아래쪽은 배경으로 이어짐)
 */
export async function heroOnBlack(input, { left, width, fade, canvas, scale }) {
  const PAGE = 17
  const smooth = (v) => clamp(v) ** 2 * (3 - 2 * clamp(v))
  const meta = await sharp(input).metadata()
  const H = Math.min(1600, meta.height)
  const { data, info } = await sharp(input)
    .extract({ left: Math.round(meta.width * left), top: 0, width: Math.round(meta.width * width), height: meta.height })
    .resize({ height: H }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const W = info.width
  const out = Buffer.alloc(W * H * 4)
  for (let p = 0; p < W * H; p++) {
    const x = (p % W) / W
    const y = Math.floor(p / W) / H
    // 메뉴 아이콘이 놓이는 위쪽과 큰 글자 뒤(왼쪽 아래)만 어둡게
    const shade = (0.42 + 0.58 * smooth(y / 0.2)) * (1 - 0.6 * smooth((y - 0.5) / 0.25) * smooth((0.55 - x) / 0.24))
    for (let c = 0; c < 3; c++) out[p * 4 + c] = Math.round(PAGE + ((data[p * 3 + c] * (255 - PAGE)) / 255) * shade)
    out[p * 4 + 3] = Math.round(255 * smooth((x - fade[0]) / (fade[1] - fade[0])) * smooth((1 - y) / 0.18))
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extend({ left: Math.max(0, Math.round((H / scale) * canvas) - W), bottom: Math.round(H / scale) - H, background: { r: PAGE, g: PAGE, b: PAGE, alpha: 0 } })
    .png({ compressionLevel: 3 }).toBuffer()
}
