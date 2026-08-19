<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import lqip from '../generated/lqip.json'

// 结构档案：四座巨构，全屏铺满 + 渐变融合，四种不同渲染
// frame=内嵌金线画框+视差 / curtain=帘幕揭示 / corridor=滚动长卷 / portal=金环聚焦
// 注意拼接 BASE_URL，兼容 GitHub Pages 子路径部署
const base = import.meta.env.BASE_URL

// WebP 压缩图路径 + LQIP 模糊占位
function imgUrl(s) {
  return s.img.replace('.jpg', '.webp')
}
function lqipStyle(s) {
  return {
    backgroundImage: `url(${lqip[s.art]})`,
    backgroundSize: 'cover',
    backgroundPosition: s.pos,
    objectPosition: s.pos
  }
}
const structures = [
  {
    id: 'S-01',
    name: '圣龛',
    en: 'The Sanctum',
    art: 'sanctum',
    effect: 'frame',
    img: base + 'images/sanctum.jpg',
    pos: 'center 30%',
    desc: '层层收分的阶梯金字塔，顶部长明灯百年不熄。朝圣者沿 999 级台阶拾级而上，直到人比尘埃还小。',
    data: ['H 268M', 'LEVELS ×9', 'EST. 公元前 ??']
  },
  {
    id: 'S-02',
    name: '天梯',
    en: 'The Ladder',
    art: 'ladder',
    effect: 'curtain',
    img: base + 'images/ladder.jpg',
    pos: 'center 38%',
    desc: '一根刺破云层的垂直轴。没有人见过它的顶端，只有传说中的维修队上去了，就再也没有下来。',
    data: ['H 1200M+', 'RUNGS ×∞', 'STATUS 未完成']
  },
  {
    id: 'S-03',
    name: '回廊',
    en: 'The Cloister',
    art: 'cloister',
    effect: 'corridor',
    img: base + 'images/cloister.jpg',
    pos: 'center 50%',
    desc: '无限重复的拱，向地平线两端延伸。回声需要四十秒才能走完一个来回，像某种缓慢的呼吸。',
    data: ['ARCHES ×4096', 'SPAN 88M', 'ECHO 40S']
  },
  {
    id: 'S-04',
    name: '环墟',
    en: 'The Ring Ruin',
    art: 'ring',
    effect: 'portal',
    img: base + 'images/ring.jpg',
    pos: 'center 50%',
    desc: '半截沉入大地的巨环。有人说它是门，有人说它是锁。黄昏时，落日会精准地穿过圆心。',
    data: ['Ø 520M', 'BURIED 61%', 'ALIGN 冬至']
  }
]

const root = ref(null)
const imgFailed = ref([])
const imgLoaded = ref([])
let raf = 0

function onImgErr(id) {
  if (!imgFailed.value.includes(id)) imgFailed.value.push(id)
}

function onImgLoad(id) {
  if (!imgLoaded.value.includes(id)) imgLoaded.value.push(id)
}

onMounted(() => {
  // 缓存图片可能不会触发 @load，挂载时主动补标记
  root.value.querySelectorAll('img[data-sid]').forEach((img) => {
    if (img.complete && img.naturalWidth > 0) onImgLoad(img.dataset.sid)
  })

  const parallaxEls = root.value.querySelectorAll('[data-parallax]')
  const panEls = root.value.querySelectorAll('[data-pan]')

  function tick() {
    const vh = window.innerHeight

    // 画框视差：随滚动缓慢移动
    parallaxEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect()
      const p = (r.top + r.height / 2 - vh / 2) / vh
      el.style.transform = `translateY(${p * -38}px)`
    })

    // 滚动长卷：全屏铺满，随滚动平移整幅竖版图片
    panEls.forEach((el) => {
      const art = el.closest('article')
      const r = art.getBoundingClientRect()
      const total = r.height - vh
      if (total <= 0) return
      const p = Math.min(1, Math.max(0, -r.top / total))
      const over = Math.max(0, el.offsetHeight - vh)
      el.style.transform = `translate3d(0, ${-p * over}px, 0)`
    })

    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <section id="archive" class="archive" ref="root">
    <header class="archive-head">
      <p class="section-tag" v-reveal>ARCHIVE · 结构档案</p>
      <h2 class="archive-title" v-reveal="'0.1s'">
        四座被月光晒暖的<em>巨构</em>
      </h2>
    </header>

    <article
      v-for="(s, i) in structures"
      :key="s.id"
      class="card"
      :class="[`effect-${s.effect}`, { flip: i % 2 === 1 }, { 'has-img': imgLoaded.includes(s.id) }]"
      v-reveal
    >
      <div class="card-index mono" aria-hidden="true">{{ s.id }}</div>

      <!-- 回廊：滚动长卷（220vh + sticky） -->
      <div v-if="s.effect === 'corridor'" class="pan-sticky">
        <template v-if="!imgFailed.includes(s.id)">
          <img
            class="pan-img"
            :class="{ loaded: imgLoaded.includes(s.id) }"
            :src="imgUrl(s)"
            :alt="s.name"
            :data-sid="s.id"
            :style="lqipStyle(s)"
            loading="lazy"
            decoding="async"
            data-pan
            @load="onImgLoad(s.id)"
            @error="onImgErr(s.id)"
          />
          <div class="edge-fade" aria-hidden="true"></div>
        </template>
        <div class="art-stage" :class="s.art" aria-hidden="true">
          <i v-for="n in 5" :key="n" :style="{ '--n': n }"></i>
          <span class="art-glow"></span>
        </div>
        <div class="card-copy plaque">
          <p class="mono card-id">{{ s.id }} — {{ s.en }}</p>
          <h3 class="card-name">{{ s.name }}</h3>
          <p class="card-desc">{{ s.desc }}</p>
          <ul class="card-data mono">
            <li v-for="d in s.data" :key="d">{{ d }}</li>
          </ul>
        </div>
      </div>

      <!-- 其余三页：全屏铺满卡片 -->
      <template v-else>
        <div class="card-media">
          <template v-if="!imgFailed.includes(s.id)">
            <img
              class="cover-img"
              :class="{ loaded: imgLoaded.includes(s.id) }"
              :src="imgUrl(s)"
              :alt="s.name"
              :data-sid="s.id"
              :style="lqipStyle(s)"
              loading="lazy"
              decoding="async"
              v-bind="s.effect === 'frame' ? { 'data-parallax': '' } : {}"
              @load="onImgLoad(s.id)"
              @error="onImgErr(s.id)"
            />
            <div class="scrim" aria-hidden="true"></div>
            <span v-if="s.effect === 'portal'" class="vignette" aria-hidden="true"></span>
            <span v-if="s.effect === 'portal'" class="portal-ring" aria-hidden="true"></span>
            <span v-if="s.effect === 'frame'" class="frame-line" aria-hidden="true"></span>
          </template>

          <!-- 无图兜底：CSS 几何巨构 -->
          <div class="art-stage" :class="s.art" aria-hidden="true">
            <template v-if="s.art === 'sanctum'">
              <i v-for="n in 6" :key="n" :style="{ '--n': n }"></i>
            </template>
            <template v-else-if="s.art === 'ladder'">
              <i class="shaft"></i>
            </template>
            <template v-else>
              <i class="ring"></i>
            </template>
            <span class="art-glow"></span>
          </div>
        </div>

        <div class="card-copy">
          <p class="mono card-id" v-reveal>{{ s.id }} — {{ s.en }}</p>
          <h3 class="card-name" v-reveal="'0.08s'">{{ s.name }}</h3>
          <p class="card-desc" v-reveal="'0.16s'">{{ s.desc }}</p>
          <ul class="card-data mono" v-reveal="'0.24s'">
            <li v-for="d in s.data" :key="d">{{ d }}</li>
          </ul>
        </div>
      </template>
    </article>
  </section>
</template>

<style scoped>
.archive {
  position: relative;
  padding: 14vh 0 0;
}

.archive-head {
  margin-bottom: 8vh;
  padding: 0 6vw;
}

.archive-title {
  margin: 14px 0 0;
  font-size: clamp(36px, 5.4vw, 72px);
  font-weight: 900;
  letter-spacing: 0.06em;
}

.archive-title em {
  font-style: normal;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--gold);
}

/* ============ 全屏铺满卡片（画框 / 帘幕 / 金环） ============ */
.card {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100vh;
  padding: 0 6vw;
  border-top: 1px solid var(--line);
}

.card-index {
  position: absolute;
  top: 5vh;
  right: 4vw;
  font-size: clamp(90px, 14vw, 200px);
  font-weight: 700;
  color: transparent;
  -webkit-text-stroke: 1px rgba(217, 164, 91, 0.16);
  pointer-events: none;
  user-select: none;
  z-index: 3;
  text-shadow: 0 2px 30px rgba(0, 0, 0, 0.5);
}

.card.flip .card-index {
  right: auto;
  left: 4vw;
}

.card-media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.cover-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.9s ease;
}

.cover-img.loaded {
  opacity: 1;
}

/* 渐变融合：文字侧压暗 + 上下融入页面底色 */
.scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(18, 10, 6, 0.94), rgba(18, 10, 6, 0.62) 38%, rgba(18, 10, 6, 0.18) 62%, transparent 78%),
    linear-gradient(rgba(18, 10, 6, 0.7), transparent 20%, transparent 78%, rgba(18, 10, 6, 0.9));
  pointer-events: none;
}

.card.flip .scrim {
  background:
    linear-gradient(-90deg, rgba(18, 10, 6, 0.94), rgba(18, 10, 6, 0.62) 38%, rgba(18, 10, 6, 0.18) 62%, transparent 78%),
    linear-gradient(rgba(18, 10, 6, 0.7), transparent 20%, transparent 78%, rgba(18, 10, 6, 0.9));
}

.has-img .art-stage {
  display: none;
}

.card-copy {
  position: relative;
  z-index: 2;
  max-width: 460px;
}

.card.flip .card-copy {
  margin-left: auto;
}

/* ============ 效果一：圣龛 · 内嵌金线画框 + 视差 ============ */
.effect-frame .cover-img {
  height: 118%;
  top: -9%;
  will-change: transform;
  transition:
    opacity 0.9s ease,
    scale 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.effect-frame .card-media:hover .cover-img {
  scale: 1.02;
}

.frame-line {
  position: absolute;
  inset: clamp(18px, 3vw, 42px);
  border: 1px solid rgba(217, 164, 91, 0.5);
  pointer-events: none;
  z-index: 2;
}

/* ============ 效果二：天梯 · 帘幕揭示 + Ken Burns ============ */
/* 注意：clip-path 会让 IntersectionObserver 判定元素不可见，
   因此揭示状态由 article.is-visible 驱动，不能挂在被裁剪的元素自身上 */
.effect-curtain .card-media {
  clip-path: inset(100% 0 0 0);
  transition: clip-path 1.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.effect-curtain.is-visible .card-media {
  clip-path: inset(0 0 0 0);
}

.effect-curtain .cover-img {
  transform: scale(1.14);
  transition:
    opacity 0.6s ease,
    transform 2.8s cubic-bezier(0.22, 1, 0.36, 1) 0.4s;
}

.effect-curtain.is-visible .cover-img {
  transform: scale(1);
}

/* ============ 效果三：回廊 · 滚动长卷 ============ */
.effect-corridor {
  display: block;
  height: 220vh;
  min-height: 0;
  padding: 0;
}

.pan-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
}

.pan-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  min-height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.9s ease;
  will-change: transform;
}

.pan-img.loaded {
  opacity: 1;
}

.edge-fade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(rgba(18, 10, 6, 0.8), transparent 20%),
    linear-gradient(90deg, rgba(18, 10, 6, 0.45), transparent 20%, transparent 80%, rgba(18, 10, 6, 0.45)),
    linear-gradient(transparent 62%, rgba(18, 10, 6, 0.92));
  pointer-events: none;
}

/* 悬浮铭牌 */
.plaque {
  position: absolute;
  right: 7vw;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  max-width: 400px;
  padding: 34px 36px;
  background: rgba(18, 10, 6, 0.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-left: 1px solid var(--gold);
}

/* ============ 效果四：环墟 · 金环聚焦 ============ */
.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 46%, transparent 26%, rgba(18, 10, 6, 0.68) 74%);
  pointer-events: none;
}

.portal-ring {
  position: absolute;
  left: 50%;
  top: 46%;
  width: min(64vh, 80vw);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border: 1px dashed rgba(217, 164, 91, 0.45);
  border-radius: 50%;
  animation: spin 46s linear infinite;
  pointer-events: none;
  z-index: 2;
}

@keyframes spin {
  to {
    rotate: 360deg;
  }
}

/* ============ 无图兜底：CSS 巨构舞台 ============ */
.art-stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(70% 55% at 50% 88%, rgba(217, 164, 91, 0.16), transparent 70%),
    linear-gradient(#180c05, #261307);
}

.art-glow {
  position: absolute;
  left: 50%;
  bottom: -12%;
  width: 70%;
  height: 46%;
  transform: translateX(-50%);
  background: radial-gradient(50% 60% at 50% 100%, rgba(217, 164, 91, 0.24), transparent 72%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.sanctum {
  flex-direction: column;
  align-items: center;
  padding-bottom: 12%;
}

.sanctum i {
  width: calc(16% + var(--n) * 11%);
  height: 9%;
  background: linear-gradient(#3d1e0c, #1d0e05);
  border-top: 1px solid rgba(217, 164, 91, 0.45);
  box-shadow: 0 -6px 22px rgba(0, 0, 0, 0.45);
}

.ladder .shaft {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 15%;
  height: 125%;
  transform: translateX(-50%);
  background:
    repeating-linear-gradient(to bottom, transparent 0 18px, rgba(217, 164, 91, 0.16) 18px 20px),
    linear-gradient(90deg, #180c05, #472411 50%, #180c05);
  box-shadow: 0 0 46px rgba(217, 164, 91, 0.16);
}

.effect-corridor .art-stage {
  gap: 3.5%;
  padding-bottom: 14%;
}

.effect-corridor .art-stage i {
  width: 13%;
  height: 46%;
  border: 2px solid rgba(217, 164, 91, 0.4);
  border-bottom: none;
  border-radius: 999px 999px 0 0;
  background: linear-gradient(rgba(61, 30, 12, 0.4), rgba(20, 10, 4, 0.85));
}

.effect-corridor .art-stage i:nth-child(1),
.effect-corridor .art-stage i:nth-child(5) {
  height: 30%;
  opacity: 0.55;
}

.effect-corridor .art-stage i:nth-child(2),
.effect-corridor .art-stage i:nth-child(4) {
  height: 38%;
  opacity: 0.8;
}

.ring .ring,
.ring i.ring {
  position: absolute;
  left: 50%;
  bottom: -34%;
  width: 74%;
  aspect-ratio: 1;
  transform: translateX(-50%);
  border-radius: 50%;
  border: clamp(14px, 2.4vw, 30px) solid #34190a;
  box-shadow:
    0 0 0 1px rgba(217, 164, 91, 0.35),
    0 0 60px rgba(217, 164, 91, 0.16) inset,
    0 0 60px rgba(217, 164, 91, 0.12);
}

/* ============ 文案 ============ */
.card-id {
  font-size: 11px;
  letter-spacing: 0.32em;
  color: var(--gold);
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.6);
}

.card-name {
  margin: 12px 0 18px;
  font-size: clamp(44px, 4.6vw, 68px);
  font-weight: 900;
  letter-spacing: 0.12em;
  color: var(--ink);
  text-shadow: 0 2px 26px rgba(0, 0, 0, 0.65);
}

.card-desc {
  max-width: 32em;
  font-size: 15px;
  line-height: 2.1;
  color: var(--ink-dim);
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.6);
}

.card-data {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
}

.card-data li {
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--gold);
  padding: 7px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(18, 10, 6, 0.35);
  backdrop-filter: blur(4px);
}

@media (max-width: 860px) {
  .card {
    min-height: 88vh;
  }
  .scrim,
  .card.flip .scrim {
    background:
      linear-gradient(rgba(18, 10, 6, 0.55), transparent 30%),
      linear-gradient(transparent 40%, rgba(18, 10, 6, 0.94) 82%);
  }
  .card-copy {
    align-self: flex-end;
    margin-bottom: 8vh;
  }
  .effect-corridor {
    height: 160vh;
  }
  .plaque {
    left: 6vw;
    right: 6vw;
    top: auto;
    bottom: 6vh;
    transform: none;
    max-width: none;
    padding: 22px 24px;
  }
}
</style>
