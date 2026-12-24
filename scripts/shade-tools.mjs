// 제품 사진 한 장에서 셰이드별 사진을 만드는 도구
//  - recolorShade: 지정한 영역(립스틱 심·파우더·병 속 액체)의 색만 바꾸고 명암과 질감은 원본 그대로 둠
//  - studioBackdrop: 제품을 윤곽대로 오려 깨끗한 단색 배경에 올림
//  - heroOnBlack: 어두운 배경의 인물 사진을 검은 히어로 배경에 자연스럽게 이어지게 함
import sharp from 'sharp'

const clamp = (v) => Math.min(1, Math.max(0, v))
const luma = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b
const read = (input) => sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true })

/** 색을 칠할 재질별 조건: 케이스·로고·그림자에 색이 번지지 않게 함 */
const MATERIAL = {
  // 붉은 심만: 은색 케이스와 검은 배경 제외
  lipstick: (r, g, b) => clamp(((r - Math.max(g, b)) / Math.max(r, 1) - 0.38) / 0.2) * clamp((r - 18) / 24),
  // 병 속 베이지만: 분홍 스펀지와 빨간 파우치 제외
  liquid: (r, g, b) => clamp(((g - b) / Math.max(r, 1) - 0.05) / 0.08) * clamp((r - 40) / 40),
  // 영역 전체가 내용물인 콤팩트
  pan: () => 1,
}

/**
 * area: 원본 픽셀 좌표. { points: [[x, y], …] } 또는 { ellipse: [cx, cy, rx, ry] }
 * contrast: 원본 명암을 얼마나 살릴지 (1 = 그대로)
 */
export async function recolorShade(input, { hex, material, area, contrast = 1, feather = 1.5 }) {
  const { data, info } = await read(input)
  const { width: W, height: H } = info
  const shape = area.ellipse
    ? `<ellipse cx="${area.ellipse[0]}" cy="${area.ellipse[1]}" rx="${area.ellipse[2]}" ry="${area.ellipse[3]}" fill="#fff"/>`
    : `<polygon points="${area.points.map((p) => p.join(',')).join(' ')}" fill="#fff"/>`
  const mask = await sharp(Buffer.from(`<svg width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#000"/>${shape}</svg>`))
    .blur(feather).extractChannel(0).raw().toBuffer()
  const soft = await sharp(data, { raw: info }).blur(1.2).raw().toBuffer()
  const target = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

  const weights = new Map()
  const levels = []
  for (let p = 0; p < W * H; p++) {
    if (!mask[p]) continue
    const i = p * 3
    const m = (mask[p] / 255) * MATERIAL[material](soft[i], soft[i + 1], soft[i + 2])
    if (m <= 0.01) continue
    weights.set(p, m)
    if (m > 0.8) levels.push(luma(data[i], data[i + 1], data[i + 2]))
  }
  levels.sort((a, b) => a - b)
  const base = levels[Math.floor(levels.length * 0.6)]
  for (const [p, m] of weights) {
    const i = p * 3
    const k = (luma(data[i], data[i + 1], data[i + 2]) / base) ** contrast
    for (let c = 0; c < 3; c++) {
      // 기준보다 밝은 곳은 흰빛을 섞어 하이라이트로 남김
      const v = k <= 1 ? target[c] * k : target[c] + (255 - target[c]) * clamp((k - 1) * 0.5)
      data[i + c] = Math.round(data[i + c] * (1 - m) + v * m)
    }
  }
  return sharp(data, { raw: info }).jpeg({ quality: 97, chromaSubsampling: '4:4:4' }).toBuffer()
}

/**
 * 제품을 윤곽대로 오려 빨간 스튜디오 배경에 올림
 *  - 케이스에 비친 원래 배경색은 무채색으로 되돌리고, 그림자는 새로 그림
 * region: 원본 픽셀 영역 { left, top, width, height } · outline: 영역 기준 SVG 도형 · scale: 결과 배율
 */
export async function studioBackdrop(input, { region, outline, scale = 1, gamma = 1.5 }) {
  const W = Math.round(region.width * scale)
  const H = Math.round(region.height * scale)
  const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`)
  const { data } = await sharp(await sharp(input).extract(region).median(3).png().toBuffer())
    .resize(W, H, { kernel: 'lanczos3' }).sharpen({ sigma: 1.1, m1: 0.2, m2: 1.8 }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  // 가장자리에 남은 배경이 묻어나지 않도록 윤곽을 살짝 안쪽으로 줄임
  const edge = await sharp(svg(`<rect width="100%" height="100%" fill="#000"/><g fill="#fff" transform="scale(${scale})">${outline}</g>`))
    .blur(1.6).extractChannel(0).raw().toBuffer()
  const cut = Buffer.alloc(W * H * 4)
  for (let p = 0; p < W * H; p++) {
    const v = Math.round(255 * (luma(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]) / 255) ** gamma)
    cut.fill(v, p * 4, p * 4 + 3)
    cut[p * 4 + 3] = Math.round(clamp((edge[p] / 255 - 0.5) / 0.4) * 255)
  }
  const shadow = await sharp(svg(`<g transform="translate(${-16 * scale} ${20 * scale}) scale(${scale})" fill="#3a0008" fill-opacity=".62">${outline}</g>`)).blur(20 * scale).png().toBuffer()
  const back = svg('<defs><radialGradient id="g" cx="58%" cy="42%" r="80%"><stop offset="0" stop-color="#e3061f"/><stop offset=".55" stop-color="#d6001c"/><stop offset="1" stop-color="#a80016"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>')
  return sharp(back)
    .composite([{ input: shadow }, { input: cut, raw: { width: W, height: H, channels: 4 } }])
    .removeAlpha().jpeg({ quality: 97, chromaSubsampling: '4:4:4' }).toBuffer()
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
