// 이미지 다운로드 → 크롭 → AVIF/WebP 반응형 출력 → 매니페스트 생성
// 사용: node scripts/build-images.mjs [--force] [--only=name1,name2]
//  - 원본은 .image-cache/ 에 보관 (git 제외), 이미 있으면 다시 받지 않음
//  - 결과: public/assets/images/<folder>/<name>-<preset>-<width>.{avif,webp}
//          src/data/images.generated.json
import { mkdir, writeFile, readFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { IMAGES, PRESETS } from './image-sources.mjs'
import { heroOnBlack, packshot } from './shade-tools.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CACHE = join(ROOT, '.image-cache')
const OUT = join(ROOT, 'public', 'assets', 'images')
const MANIFEST = join(ROOT, 'src', 'data', 'images.generated.json')
const PUBLIC_PREFIX = '/assets/images'

const args = process.argv.slice(2)
const force = args.includes('--force')
const only = args.find((a) => a.startsWith('--only='))?.slice(7).split(',')

const exists = (p) => access(p).then(() => true, () => false)

function downloadUrl(img) {
  if (img.provider === 'Unsplash') return `${img.src}?w=${img.width ?? 2560}&fit=max&q=90&fm=jpg`
  return `${img.src}?auto=compress&cs=tinysrgb&w=${img.width ?? 2560}`
}

async function fetchOriginal(img) {
  if (img.local) return join(ROOT, img.local)
  const file = join(CACHE, `${img.cache ?? img.name}.jpg`)
  if ((!force || !img.src) && (await exists(file))) return file
  if (!img.src) throw new Error(`${img.name}: 직접 제공한 원본이 .image-cache에 없음`)
  const res = await fetch(downloadUrl(img))
  if (!res.ok) throw new Error(`${img.name}: HTTP ${res.status} ${downloadUrl(img)}`)
  await writeFile(file, Buffer.from(await res.arrayBuffer()))
  return file
}

/** 위쪽 배경을 부드럽게 이어 붙임: 첫 줄에서 머리카락처럼 어두운 부분은 양옆 배경색으로 메우고 가로로 흐리게 */
async function extendTopSmooth(input, ratio) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const luma = (x) => 0.3 * data[x * 3] + 0.59 * data[x * 3 + 1] + 0.11 * data[x * 3 + 2]
  const dark = Array.from({ length: W }, (_, x) => luma(x) < 105)
  const PAD = 45
  const bad = dark.map((_, x) => dark.slice(Math.max(0, x - PAD), x + PAD + 1).some(Boolean))
  const row = Array.from({ length: W }, (_, x) => [0, 1, 2].map((c) => data[x * 3 + c]))
  for (let x = 0; x < W; x++) {
    if (!bad[x]) continue
    let end = x
    while (end < W && bad[end]) end++
    const a = row[x - 1] ?? row[end]
    const b = row[end] ?? a
    for (let i = x; i < end; i++) row[i] = a.map((v, c) => v + ((b[c] - v) * (i - x + 1)) / (end - x + 1))
    x = end
  }
  const R = 24
  const smooth = row.map((_, x) => {
    const part = row.slice(Math.max(0, x - R), x + R + 1)
    return [0, 1, 2].map((c) => part.reduce((n, p) => n + p[c], 0) / part.length)
  })
  const T = Math.round(ratio * H)
  const strip = Buffer.alloc(W * T * 3)
  for (let y = 0; y < T; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) strip[(y * W + x) * 3 + c] = Math.round(smooth[x][c])
  return sharp(Buffer.concat([strip, data]), { raw: { width: W, height: H + T, channels: 3 } }).jpeg({ quality: 97 }).toBuffer()
}

/** 핑크 배경만 채도를 올림. 베이지·검정 제품 색은 그대로 (빨강 > 파랑 ≥ 초록인 픽셀만 부드럽게 적용) */
async function vividPink(input, gain, keep) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  // 노이즈가 얼룩으로 커지지 않도록 적용 범위는 흐린 사본에서 판단하고, 색 변화량도 흐린 값으로 계산
  const soft = await sharp(data, { raw: info }).blur(9).raw().toBuffer()
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [soft[i], soft[i + 1], soft[i + 2]]
    const [x, y] = [((i / 3) % info.width) / info.width, Math.floor(i / 3 / info.width) / info.height]
    if (keep && x > keep[0] && x < keep[2] && y > keep[1] && y < keep[3]) continue
    const mask = Math.min(1, Math.max(0, (b - g + 4) / 16)) * Math.min(1, Math.max(0, (r - g - 25) / 35))
    if (!mask) continue
    const k = 1 + (gain - 1) * mask
    data[i + 1] = Math.max(0, Math.round(data[i + 1] - (r - g) * (k - 1)))
    data[i + 2] = Math.max(0, Math.round(data[i + 2] - (r - b) * (k - 1) * 0.55))
  }
  return sharp(data, { raw: info }).jpeg({ quality: 97 }).toBuffer()
}

async function build(img) {
  const file = await fetchOriginal(img)
  // 좌우 반전·색조 보정이 있으면 먼저 적용한 이미지를 원본으로 사용
  let original = file
  if (img.flip || img.hue || img.saturate) {
    let edit = sharp(file)
    if (img.flip) edit = edit.flop()
    if (img.hue || img.saturate) edit = edit.modulate({ hue: img.hue ?? 0, saturation: img.saturate ?? 1 })
    original = await edit.jpeg({ quality: 95 }).toBuffer()
  }
  if (img.heroOnBlack) original = await heroOnBlack(original, img.heroOnBlack)
  if (img.packshot) original = await packshot(original, { ...img.packshot, ratio: PRESETS[img.presets[0]].ratio })
  if (img.vividPink) original = await vividPink(original, img.vividPink, img.vividKeep)
  if (img.extend?.smoothTop) original = await extendTopSmooth(original, img.extend.smoothTop)
  else if (img.extend) {
    const m = await sharp(original).metadata()
    const topped = await sharp(original)
      .extend({ top: Math.round((img.extend.top ?? 0) * m.height), extendWith: 'copy' })
      .toBuffer()
    original = await sharp(topped)
      .extend({
        left: Math.round((img.extend.left ?? 0) * m.width),
        bottom: Math.round((img.extend.bottom ?? 0) * m.height),
        extendWith: 'mirror',
      })
      .jpeg({ quality: 95 })
      .toBuffer()
  }
  const meta = await sharp(original).metadata()
  const { dominant } = await sharp(original).stats()
  const placeholder = img.packshot ? '#f2f2f2' : img.heroOnBlack ? 'transparent' : `#${[dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
  const dir = join(OUT, img.folder)
  await mkdir(dir, { recursive: true })

  const variants = {}
  for (const key of img.presets) {
    const { ratio, widths } = PRESETS[key]
    const [rw, rh] = ratio
    // 구도를 직접 지정한 프리셋은 그 영역만 사용 (원본 대비 비율)
    const c = img.crop?.[key]
    const area = c && {
      left: Math.round(c.x * meta.width),
      top: Math.round(c.y * meta.height),
      width: Math.round(c.w * meta.width),
      height: Math.round((c.w * meta.width * rh) / rw),
    }
    const src = area ?? meta
    // 해당 비율로 잘라낼 수 있는 최대 폭 (업스케일 금지)
    const maxW = Math.floor(Math.min(src.width, (src.height * rw) / rh))
    const usable = widths.filter((w) => w <= maxW)
    if (usable.length === 0 || usable.at(-1) < widths.at(-1)) usable.push(Math.min(maxW, widths.at(-1)))
    const list = [...new Set(usable)].sort((a, b) => a - b)
    const files = []
    for (const w of list) {
      const h = Math.round((w * rh) / rw)
      const base = `${img.name}-${key}-${w}`
      const pipeline = () =>
        (area ? sharp(original).extract(area) : sharp(original)).resize(w, h, { fit: 'cover', position: (typeof img.focal === 'object' ? img.focal[key] : img.focal) ?? sharp.strategy.attention })
      await pipeline().avif({ quality: 50, effort: 4 }).toFile(join(dir, `${base}.avif`))
      await pipeline().webp({ quality: 72 }).toFile(join(dir, `${base}.webp`))
      files.push({ w, h, avif: `${PUBLIC_PREFIX}/${img.folder}/${base}.avif`, webp: `${PUBLIC_PREFIX}/${img.folder}/${base}.webp` })
    }
    variants[key] = { ratio: `${rw}/${rh}`, files }
  }

  return {
    name: img.name,
    folder: img.folder,
    category: img.category,
    pages: img.pages,
    slot: img.slot,
    alt: img.decorative ? '' : img.alt,
    decorative: Boolean(img.decorative),
    caution: img.caution ?? null,
    placeholder,
    original: { width: meta.width, height: meta.height },
    variants,
    source: {
      provider: img.provider,
      page: img.page,
      author: img.author,
      profile: img.profile,
      license: img.license,
      licenseUrl: img.licenseUrl,
    },
  }
}

await mkdir(CACHE, { recursive: true })
const prev = (await exists(MANIFEST)) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {}
const targets = only ? IMAGES.filter((i) => only.includes(i.name)) : IMAGES
const result = only ? { ...prev } : {}
const failed = []

// 동시 4개씩 처리
for (let i = 0; i < targets.length; i += 4) {
  const batch = targets.slice(i, i + 4)
  const done = await Promise.allSettled(batch.map(build))
  done.forEach((r, j) => {
    if (r.status === 'fulfilled') result[batch[j].name] = r.value
    else failed.push(`${batch[j].name}: ${r.reason?.message ?? r.reason}`)
  })
  process.stdout.write(`\r${Math.min(i + 4, targets.length)}/${targets.length}`)
}
process.stdout.write('\n')

// 원본 목록 순서대로 정렬해 저장
const ordered = Object.fromEntries(IMAGES.filter((i) => result[i.name]).map((i) => [i.name, result[i.name]]))
await writeFile(MANIFEST, JSON.stringify(ordered, null, 2) + '\n')
// 브라우저용 축약본: URL은 규칙(폴더/이름-프리셋-폭)으로 조립 → 번들 크기 절약 (src/lib/images.ts)
const client = Object.fromEntries(
  Object.values(ordered).map((i) => [
    i.name,
    {
      folder: i.folder,
      alt: i.alt,
      color: i.placeholder,
      widths: Object.fromEntries(Object.entries(i.variants).map(([k, v]) => [k, v.files.map((x) => x.w)])),
    },
  ]),
)
await writeFile(join(ROOT, 'src', 'data', 'images.client.json'), JSON.stringify(client) + '\n')
console.log(`manifest: ${Object.keys(ordered).length} images`)
if (failed.length) {
  console.error('FAILED:\n' + failed.join('\n'))
  process.exitCode = 1
}
