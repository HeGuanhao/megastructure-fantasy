<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

// 巨构场景：滚动驱动的视差 —— 生图完整等高展示 + 虚化底衬；无图时回退 CSS 巨门
// 注意拼接 BASE_URL，兼容 GitHub Pages 子路径部署
import lqip from '../generated/lqip.json'
const base = import.meta.env.BASE_URL
const gateImgUrl = base + 'images/gate.webp'
const gateStyle = {
  backgroundImage: `url(${lqip.gate})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}
const sec = ref(null)
const gateImg = ref(null)
const gate = ref(null)
const back = ref(null)
const fog = ref(null)
const fig = ref(null)
const caption = ref(null)
const imgOk = ref(true)
let raf = 0

onMounted(() => {
  function tick() {
    const el = sec.value
    if (el) {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const total = rect.height - vh
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)))

      if (back.value) back.value.style.transform = `translate3d(0, ${p * -30}px, 0)`
      if (imgOk.value && gateImg.value) {
        // 全屏铺满 + 滚动长卷：随滚动平移整幅竖版图片
        const over = Math.max(0, gateImg.value.offsetHeight - vh)
        gateImg.value.style.transform = `translate3d(0, ${-p * over}px, 0)`
      } else if (gate.value) {
        gate.value.style.transform = `translate3d(0, ${(p - 0.5) * -90}px, 0) scale(${1 + p * 0.12})`
      }
      if (fog.value) fog.value.style.opacity = 0.3 + p * 0.4
      if (fig.value) fig.value.style.transform = `translate3d(-50%, ${p * -14}px, 0)`
      if (caption.value) {
        caption.value.style.opacity = Math.min(1, Math.max(0, (p - 0.25) * 2.2))
        caption.value.style.transform = `translate3d(0, ${(1 - Math.min(1, p * 2)) * 40}px, 0)`
      }
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <section id="gate" ref="sec" class="gate-sec">
    <div class="gate-sticky" :class="{ 'has-img': imgOk }">
      <!-- AI 生图：全屏铺满，滚动驱动纵向平移，渐变融合边缘 -->
      <template v-if="imgOk">
        <img
          ref="gateImg"
          class="scene-img"
          :src="gateImgUrl"
          :style="gateStyle"
          alt="巨门"
          loading="lazy"
          decoding="async"
          @error="imgOk = false"
        />
        <div class="edge-fade" aria-hidden="true"></div>
      </template>

      <!-- 暖色天空与落日（无图兜底） -->
      <div class="sky" aria-hidden="true"></div>
      <div class="sun" aria-hidden="true"></div>

      <!-- 远方塔楼剪影 -->
      <div ref="back" class="back-towers" aria-hidden="true">
        <i style="--x: 6%; --w: 5vw; --h: 46vh"></i>
        <i style="--x: 15%; --w: 3vw; --h: 60vh"></i>
        <i style="--x: 24%; --w: 6vw; --h: 38vh"></i>
        <i style="--x: 71%; --w: 4vw; --h: 55vh"></i>
        <i style="--x: 81%; --w: 6vw; --h: 42vh"></i>
        <i style="--x: 91%; --w: 3vw; --h: 62vh"></i>
      </div>

      <!-- 巨门本体（无图兜底） -->
      <div ref="gate" class="gate" aria-hidden="true">
        <div class="pillar left"></div>
        <div class="pillar right"></div>
        <div class="lintel"></div>
        <div class="gate-glow"></div>
      </div>

      <!-- 人的尺度（无图兜底） -->
      <div ref="fig" class="figure" aria-hidden="true">
        <svg viewBox="0 0 24 60" width="20" height="50">
          <circle cx="12" cy="7" r="5" fill="currentColor" />
          <path d="M12 13c-4 0-6 3-6 7v14h4v16h4V34h4V20c0-4-2-7-6-7z" fill="currentColor" />
        </svg>
        <span class="figure-shadow"></span>
        <span class="figure-note mono">人的尺度 · HUMAN 1.7M</span>
      </div>

      <!-- 雾层 -->
      <div ref="fog" class="fog" aria-hidden="true"></div>
      <div class="ground-fog" aria-hidden="true"></div>

      <!-- 说明文字 -->
      <div ref="caption" class="caption">
        <p class="section-tag">STRUCTURE G-01</p>
        <h2 class="caption-title">巨门 <span class="en">The Colossal Gate</span></h2>
        <p class="caption-desc">
          高度 412 米，单柱重逾百万吨。它不通往任何地方——<br />它本身就是目的地。
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gate-sec {
  position: relative;
  height: 240vh;
  background: var(--bg-2);
}

.gate-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
}

/* —— 生图模式：全屏铺满 + 渐变融合 —— */
.scene-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  min-height: 100%;
  object-fit: cover;
  will-change: transform;
}

.edge-fade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(rgba(18, 10, 6, 0.85), transparent 18%),
    linear-gradient(90deg, rgba(18, 10, 6, 0.5), transparent 22%, transparent 78%, rgba(18, 10, 6, 0.5)),
    linear-gradient(transparent 58%, rgba(18, 10, 6, 0.92));
  pointer-events: none;
}

.has-img .sky,
.has-img .sun,
.has-img .back-towers,
.has-img .gate,
.has-img .figure {
  display: none;
}

/* —— 以下为无图兜底的 CSS 场景 —— */
.sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(60vw 60vh at 50% 88%, rgba(217, 164, 91, 0.35), transparent 65%),
    linear-gradient(#160b05 0%, #331a0b 55%, #5c3212 82%, #8f5c2e 100%);
}

.sun {
  position: absolute;
  left: 50%;
  bottom: 16vh;
  width: 34vmin;
  aspect-ratio: 1;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, #f7e3b4 0%, #d9a45b 45%, rgba(217, 164, 91, 0) 72%);
  filter: blur(2px);
  opacity: 0.95;
}

.back-towers i {
  position: absolute;
  bottom: 0;
  left: var(--x);
  width: var(--w);
  height: var(--h);
  background: linear-gradient(#1c0d05, #2e1608);
  opacity: 0.75;
  box-shadow: -6px 0 24px rgba(217, 164, 91, 0.06) inset;
}

.back-towers i::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0 14px,
    rgba(217, 164, 91, 0.05) 14px 15px
  );
}

.gate {
  position: absolute;
  inset: 0;
  will-change: transform;
}

.pillar {
  position: absolute;
  bottom: -10vh;
  width: 15vw;
  height: 135vh;
  background:
    repeating-linear-gradient(to bottom, transparent 0 46px, rgba(0, 0, 0, 0.35) 46px 48px),
    repeating-linear-gradient(to bottom, transparent 0 46px, rgba(217, 164, 91, 0.07) 44px 46px),
    linear-gradient(#3d1e0c, #200f06 60%, #140a04);
  box-shadow: 0 0 60px rgba(0, 0, 0, 0.6);
}

.pillar.left {
  left: 16vw;
  border-right: 2px solid rgba(217, 164, 91, 0.32);
}

.pillar.right {
  right: 16vw;
  border-left: 2px solid rgba(217, 164, 91, 0.32);
}

.lintel {
  position: absolute;
  top: 6vh;
  left: 50%;
  transform: translateX(-50%);
  width: 76vw;
  height: 15vh;
  background:
    repeating-linear-gradient(to right, transparent 0 60px, rgba(0, 0, 0, 0.3) 60px 63px),
    linear-gradient(#452310, #241106 70%, #180c05);
  border-bottom: 2px solid rgba(217, 164, 91, 0.38);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
}

.gate-glow {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 32vw;
  height: 70vh;
  transform: translateX(-50%);
  background: radial-gradient(50% 60% at 50% 80%, rgba(217, 164, 91, 0.35), transparent 70%);
  mix-blend-mode: screen;
}

.figure {
  position: absolute;
  left: 50%;
  bottom: 9vh;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #f2e4ca;
  filter: drop-shadow(0 0 8px rgba(237, 199, 135, 0.8));
}

.figure-shadow {
  width: 90px;
  height: 10px;
  margin-top: 4px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.75), transparent 70%);
}

.figure-note {
  margin-top: 14px;
  font-size: 9px;
  letter-spacing: 0.3em;
  color: var(--copper);
}

/* —— 雾 —— */
.fog {
  position: absolute;
  inset: 0;
  background: radial-gradient(70vw 50vh at 50% 70%, rgba(217, 164, 91, 0.12), transparent 70%);
  opacity: 0.3;
  pointer-events: none;
}

.ground-fog {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 32vh;
  background: linear-gradient(transparent, rgba(18, 10, 6, 0.92) 75%);
  pointer-events: none;
}

/* —— 文字 —— */
.caption {
  position: absolute;
  left: 6vw;
  bottom: 12vh;
  max-width: 460px;
  opacity: 0;
}

.caption-title {
  margin: 10px 0 14px;
  font-size: clamp(40px, 5vw, 64px);
  font-weight: 900;
  letter-spacing: 0.08em;
  color: var(--ink);
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.6);
}

.caption-title .en {
  display: block;
  font-family: var(--display);
  font-style: italic;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-top: 8px;
}

.caption-desc {
  font-size: 15px;
  line-height: 2;
  color: var(--ink-dim);
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.6);
}
</style>
