// src/data/images.generated.json → docs/image-mapping.md (이미지 매핑 표 자동 생성)
// 사용: node scripts/image-doc.mjs
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CATEGORIES } from './image-sources.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const data = JSON.parse(await readFile(join(ROOT, 'src/data/images.generated.json'), 'utf8'))
const items = Object.values(data)
const PAGES = ['Home', 'Collection', 'Product Detail', 'Editorial', 'Editorial Detail', 'Beauty Lab', 'About']

const ratios = (i) => Object.entries(i.variants).map(([k, v]) => `${k} ${v.ratio}`).join('<br>')
const status = (i) => (i.caution ? `⚠ ${i.caution}` : `✅ ${i.source.license}`)
const row = (i) =>
  `| \`${i.folder}/${i.name}\` | ${i.slot} | ${ratios(i)} | ${i.pages.join(', ')} | ${i.decorative ? '(장식, alt 없음)' : i.alt} | ${i.source.page ? `[${i.source.provider}](${i.source.page}) · ${i.source.author}` : `${i.source.provider} (원작자 미확인)`} | ${status(i)} |`

const files = items.reduce((n, i) => n + Object.values(i.variants).reduce((m, v) => m + v.files.length * 2, 0), 0)
let md = `# GLOSSY 이미지 매핑 문서 (STEP 03)

> 자동 생성 파일 — \`node scripts/image-doc.mjs\`. 원본 목록은 \`scripts/image-sources.mjs\`.
> 시각 검수 페이지: \`docs/image-library.html\` (glossy 폴더를 루트로 정적 서버 실행 후 열기)

- 총 **${items.length}장** · 출력 파일 **${files}개** (AVIF + WebP, 크롭·폭별)
- 출처: Unsplash ${items.filter((i) => i.source.provider === 'Unsplash').length}장 · Pexels ${items.filter((i) => i.source.provider === 'Pexels').length}장 · Pinterest ${items.filter((i) => !i.source.page).length}장
- 라이선스 주의 ${items.filter((i) => i.caution).length}장

## 페이지별 사용 수

| 페이지 | 이미지 수 |
|---|---|
${PAGES.map((p) => `| ${p} | ${items.filter((i) => i.pages.includes(p)).length} |`).join('\n')}

`
for (const c of CATEGORIES) {
  const group = items.filter((i) => i.category === c)
  md += `## ${c} (${group.length})

| 파일명 | 용도·사용 위치 | 비율(크롭) | 적용 페이지 | Alt | 출처 | 라이선스 |
|---|---|---|---|---|---|---|
${group.map(row).join('\n')}

`
}
await writeFile(join(ROOT, 'docs/image-mapping.md'), md)
console.log(`docs/image-mapping.md: ${items.length} rows`)
