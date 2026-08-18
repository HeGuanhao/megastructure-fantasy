<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

// 字符雨画布：宣言区的暖色字符暗月氛围底
const canvasRef = ref(null)
let raf = 0
let cleanup = () => {}

onMounted(() => {
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')
  const CHARS = '巨构幻想暗月之门圣龛天梯回廊环墟01·:+*#%'
  const FS = 16
  let drops = []
  let cols = 0

  function resize() {
    const parent = canvas.parentElement
    canvas.width = parent.clientWidth
    canvas.height = parent.clientHeight
    cols = Math.ceil(canvas.width / FS)
    drops = Array.from({ length: cols }, () => Math.random() * -60)
  }

  function draw() {
    ctx.fillStyle = 'rgba(24, 12, 5, 0.14)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.font = `${FS}px "JetBrains Mono", "Noto Serif SC", monospace`
    const tails = ['rgba(217, 164, 91, 0.34)', 'rgba(217, 164, 91, 0.26)', 'rgba(176, 121, 93, 0.3)']
    for (let i = 0; i < cols; i++) {
      const ch = CHARS[(Math.random() * CHARS.length) | 0]
      const x = i * FS
      const y = drops[i] * FS
      // 头部亮、尾部暗；统一的古铜金色调
      ctx.fillStyle = Math.random() > 0.975 ? '#f2dcae' : tails[i % tails.length]
      ctx.fillText(ch, x, y)
      if (y > canvas.height && Math.random() > 0.985) drops[i] = Math.random() * -40
      drops[i] += 0.55
    }
    raf = requestAnimationFrame(draw)
  }

  resize()
  draw()
  window.addEventListener('resize', resize)

  cleanup = () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
  }
})

onBeforeUnmount(() => cleanup())
</script>

<template>
  <section id="manifesto" class="manifesto">
    <canvas ref="canvasRef" class="rain" aria-hidden="true"></canvas>
    <div class="manifesto-inner">
      <p class="section-tag" v-reveal>MANIFESTO · 宣言</p>
      <p class="m-line" v-reveal="'0.1s'">我们建造的不是建筑，</p>
      <p class="m-line em" v-reveal="'0.25s'">是信仰的容器。</p>
      <p class="m-line" v-reveal="'0.4s'">当月光穿过四百米的拱门，</p>
      <p class="m-line em" v-reveal="'0.55s'">渺小即庄严。</p>
      <p class="m-sign mono" v-reveal="'0.7s'">—— 巨构幻想委员会 · COMMITTEE OF MEGASTRUCTURE FANTASY</p>
    </div>
  </section>
</template>

<style scoped>
.manifesto {
  position: relative;
  min-height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #180c05;
  border-top: 1px solid var(--line);
}

.rain {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.55;
}

.manifesto::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 60% at 50% 50%, transparent 30%, rgba(21, 11, 5, 0.9) 100%);
  pointer-events: none;
}

.manifesto-inner {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 0 6vw;
}

.m-line {
  margin: 0.2em 0;
  font-size: clamp(30px, 5.2vw, 68px);
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.5;
  color: var(--ink);
}

.m-line.em {
  font-weight: 900;
  color: var(--gold);
}

.m-sign {
  margin-top: 8vh;
  font-size: 11px;
  letter-spacing: 0.3em;
  color: var(--copper);
}
</style>
