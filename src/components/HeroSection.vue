<script setup>
import { ref } from 'vue'
import CharMoon from './CharMoon.vue'
import lqip from '../generated/lqip.json'

// 可选：public/images/hero-bg.webp 存在时作为 Hero 远景氛围
// 注意拼接 BASE_URL，兼容 GitHub Pages 子路径部署；LQIP 模糊占位先行显示
const base = import.meta.env.BASE_URL
const bgOk = ref(true)
const bgStyle = {
  backgroundImage: `url(${lqip['hero-bg']})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center 26%'
}
</script>

<template>
  <section id="hero" class="hero">
    <img
      v-if="bgOk"
      class="hero-bg"
      :src="base + 'images/hero-bg.webp'"
      :style="bgStyle"
      alt=""
      fetchpriority="high"
      @error="bgOk = false"
    />
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="section-tag hero-tag">CHAR DARK MOON · WARM REMAKE</p>
        <h1 class="hero-title">
          <span class="line" style="--d: 0.05s">巨构</span>
          <span class="line outline" style="--d: 0.18s">幻想</span>
        </h1>
        <p class="hero-sub" style="--d: 0.35s">
          以字符为砖、以月光为浆，筑起超越人尺度的暖色纪念碑。
          <br />
          <span class="mono">MEGASTRUCTURE — A MONUMENT BEYOND HUMAN SCALE.</span>
        </p>
        <div class="hero-meta mono" style="--d: 0.5s">
          <span>N 31°14′ · E 121°29′</span>
          <span>ALT +8848M</span>
          <span>REV. 2026-暖调</span>
        </div>
      </div>
      <div class="hero-moon">
        <CharMoon />
      </div>
    </div>

    <a class="scroll-hint mono" href="#gate" aria-label="向下滚动">
      <span>SCROLL · 进入巨门</span>
      <i></i>
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 120px 6vw 80px;
  overflow: hidden;
}

/* 全屏满铺背景 */
.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 26%;
  opacity: 0.5;
  -webkit-mask-image: linear-gradient(#000 62%, transparent 98%);
  mask-image: linear-gradient(#000 62%, transparent 98%);
  pointer-events: none;
}

.hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: 4vw;
  width: 100%;
}

.hero-tag {
  animation: rise 1s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-title {
  margin: 18px 0 8px;
  font-size: clamp(72px, 13vw, 190px);
  font-weight: 900;
  line-height: 1.02;
  letter-spacing: 0.04em;
}

.line {
  display: block;
  animation: rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0s);
  background: linear-gradient(170deg, #f8eed6 30%, var(--gold-bright) 75%, var(--gold) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.line.outline {
  background: none;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--gold);
}

.hero-sub {
  max-width: 34em;
  margin: 26px 0 0;
  font-size: 17px;
  line-height: 2;
  color: var(--ink-dim);
  animation: rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0s);
}

.hero-sub .mono {
  font-family: var(--display);
  font-style: italic;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.22em;
  color: var(--gold);
}

.hero-meta {
  display: flex;
  gap: 28px;
  margin-top: 40px;
  font-size: 11px;
  letter-spacing: 0.2em;
  color: var(--rust);
  animation: rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0s);
}

.hero-moon {
  min-width: 0;
}

.scroll-hint {
  position: absolute;
  left: 50%;
  bottom: 26px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 10px;
  letter-spacing: 0.35em;
  color: var(--ink-dim);
  transition: color 0.3s;
}

.scroll-hint:hover {
  color: var(--amber);
}

.scroll-hint i {
  width: 1px;
  height: 52px;
  background: linear-gradient(var(--amber), transparent);
  animation: drip 1.8s ease-in-out infinite;
}

@keyframes drip {
  0% {
    transform: scaleY(0);
    transform-origin: top;
  }
  45% {
    transform: scaleY(1);
    transform-origin: top;
  }
  55% {
    transform: scaleY(1);
    transform-origin: bottom;
  }
  100% {
    transform: scaleY(0);
    transform-origin: bottom;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(46px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 860px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
  .hero-moon {
    order: -1;
    max-width: 320px;
    margin: 0 auto;
  }
}
</style>
