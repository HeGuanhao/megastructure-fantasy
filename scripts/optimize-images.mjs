// 图片优化：public/images/*.jpg → WebP 压缩版 + LQIP 模糊占位
// 用法：node scripts/optimize-images.mjs
import sharp from 'sharp'
import { readdir, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const SRC = 'raw-images'
const OUT = 'public/images'

const files = (await readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f))
const lqip = {}

for (const file of files) {
  const name = file.replace(/\.jpe?g$/i, '')
  const input = join(SRC, file)

  // 主图：WebP，宽不超 1600
  const out = join(OUT, `${name}.webp`)
  const info = await sharp(input)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(out)
  console.log(`${name}.webp  ${(info.size / 1024).toFixed(0)} KB`)

  // LQIP：24px 宽迷你图，base64 内嵌
  const tiny = await sharp(input).resize({ width: 24 }).webp({ quality: 30 }).toBuffer()
  lqip[name] = `data:image/webp;base64,${tiny.toString('base64')}`
}

await mkdir('src/generated', { recursive: true })
await writeFile('src/generated/lqip.json', JSON.stringify(lqip, null, 2))
console.log('lqip.json 生成完毕')
