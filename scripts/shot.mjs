// 截图脚本：用本机 Chrome 验证页面各区效果
// 用法：先启动 dev server（npm run dev -- --port 5199），再运行 node scripts/shot.mjs
import puppeteer from 'puppeteer-core'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const BASE = process.env.URL || 'http://localhost:5199'

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--disable-gpu', '--hide-scrollbars']
})

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 30000 })
await new Promise((r) => setTimeout(r, 4000))
await page.screenshot({ path: 'shot-1-hero.png' })

// 巨门：滚到 sticky 区间中段，让视差生效
const gateTop = await page.evaluate(() => document.querySelector('#gate').offsetTop)
await page.evaluate((y) => window.scrollTo(0, y), gateTop + 900)
await new Promise((r) => setTimeout(r, 1200))
await page.screenshot({ path: 'shot-2-gate.png' })

// 结构档案：逐张卡片截图
const cardTops = await page.evaluate(() =>
  [...document.querySelectorAll('#archive .card')].map((c) => c.getBoundingClientRect().top + window.scrollY)
)
for (let i = 0; i < cardTops.length; i++) {
  await page.evaluate((y) => window.scrollTo(0, y), cardTops[i] + 10)
  await new Promise((r) => setTimeout(r, 2200))
  await page.screenshot({ path: `shot-3-card-${i + 1}.png` })
}

// 宣言
const manifestoTop = await page.evaluate(() => document.querySelector('#manifesto').offsetTop)
await page.evaluate((y) => window.scrollTo(0, y), manifestoTop)
await new Promise((r) => setTimeout(r, 1500))
await page.screenshot({ path: 'shot-4-manifesto.png' })

await browser.close()
console.log('done')
