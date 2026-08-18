<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

// 「字符暗月」核心：用字符逐格渲染一轮暖月
const wrap = ref(null)
const canvasRef = ref(null)
let raf = 0
let targetX = 0
let targetY = 0
let curX = 0
let curY = 0
let cleanup = () => {}

// 陨石坑（归一化坐标 -1 ~ 1）
const craters = [
  { x: -0.32, y: -0.24, r: 0.22 },
  { x: 0.22, y: 0.12, r: 0.26 },
  { x: -0.05, y: 0.42, r: 0.14 },
  { x: 0.35, y: -0.38, r: 0.12 },
  { x: -0.42, y: 0.26, r: 0.1 },
  { x: 0.05, y: -0.55, r: 0.09 }
]

onMounted(() => {
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')
  const COLS = 88
  const ROWS = 88
  const CHARS = ' .·:;~+=*#%@'
  let W = 0

  function resize() {
    const s = Math.min(wrap.value.clientWidth, window.innerHeight * 0.78)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = s
    canvas.width = s * dpr
    canvas.height = s * dpr
    canvas.style.width = s + 'px'
    canvas.style.height = s + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function brightness(nx, ny, t) {
    const d = Math.sqrt(nx * nx + ny * ny)
    if (d >= 1) return 0
    const nz = Math.sqrt(Math.max(0, 1 - d * d))
    // 光源方向缓慢呼吸
    const lx = -0.42 + Math.sin(t * 0.00011) * 0.1
    const ly = -0.55 + Math.cos(t * 0.00009) * 0.06
    const lz = 0.72
    let l = Math.max(0, nx * lx + ny * ly + nz * lz)
    l = 0.3 + 0.7 * l
    for (const c of craters) {
      const dx = (nx - c.x) / c.r
      const dy = (ny - c.y) / c.r
      const cd = dx * dx + dy * dy
      if (cd < 1) l *= 0.66 + 0.34 * cd
    }
    l *= 0.5 + 0.5 * nz // 边缘变暗
    return Math.min(1, l)
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, W)
    const cell = W / COLS
    ctx.font = `${cell * 1.04}px "JetBrains Mono", ui-monospace, monospace`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const R = COLS * 0.47
    const cx0 = COLS / 2
    const cy0 = ROWS / 2
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const v = brightness((x - cx0) / R, (y - cy0) / R, t)
        if (v < 0.03) continue
        const ch = CHARS[Math.min(CHARS.length - 1, (v * CHARS.length) | 0)]
        // 与 hero-bg 月亮一致的古铜金单色
        const hue = 38 + v * 7
        const sat = 36 + v * 24
        const light = 12 + v * 66
        ctx.fillStyle = `hsl(${hue} ${sat}% ${light}%)`
        ctx.fillText(ch, x * cell + cell / 2, y * cell + cell / 2)
      }
    }
    // 鼠标视差缓动
    curX += (targetX - curX) * 0.05
    curY += (targetY - curY) * 0.05
    wrap.value.style.transform = `translate3d(${curX * 24}px, ${curY * 18}px, 0)`
    raf = requestAnimationFrame(draw)
  }

  function onMove(e) {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2
    targetY = (e.clientY / window.innerHeight - 0.5) * 2
  }

  resize()
  raf = requestAnimationFrame(draw)
  window.addEventListener('resize', resize)
  window.addEventListener('mousemove', onMove)

  cleanup = () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMove)
  }
})

onBeforeUnmount(() => cleanup())
</script>

<template>
  <div ref="wrap" class="moon-wrap">
    <div class="moon-halo" aria-hidden="true"></div>
    <canvas ref="canvasRef" class="moon-canvas"></canvas>
  </div>
</template>

<style scoped>
.moon-wrap {
  position: relative;
  width: 100%;
  display: grid;
  place-items: center;
  will-change: transform;
}

.moon-halo {
  position: absolute;
  width: 120%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(217, 164, 91, 0.16) 0%,
    rgba(217, 164, 91, 0.06) 38%,
    transparent 68%
  );
  filter: blur(10px);
  animation: halo-breathe 6s ease-in-out infinite;
}

@keyframes halo-breathe {
  0%,
  100% {
    opacity: 0.75;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}

.moon-canvas {
  position: relative;
  filter: drop-shadow(0 0 26px rgba(217, 164, 91, 0.28));
}
</style>
