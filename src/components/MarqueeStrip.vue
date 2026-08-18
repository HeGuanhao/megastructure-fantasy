<script setup>
const items = ['巨构幻想', 'MEGASTRUCTURE FANTASY', '字符暗月', 'CHAR DARK MOON', '暖调重制', 'WARM REMAKE']
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      <template v-for="n in 2" :key="n">
        <span v-for="(t, i) in items" :key="i" class="marquee-item" :class="{ ghost: i % 2 === 1 }">
          {{ t }} <em>✦</em>
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  padding: 26px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: rgba(255, 140, 60, 0.03);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: scroll 26s linear infinite;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-item {
  display: flex;
  align-items: center;
  gap: 28px;
  padding-right: 28px;
  font-size: 30px;
  font-weight: 900;
  letter-spacing: 0.18em;
  white-space: nowrap;
  color: var(--ink);
}

.marquee-item.ghost {
  font-family: var(--display);
  font-style: italic;
  font-weight: 500;
  font-size: 24px;
  color: transparent;
  -webkit-text-stroke: 1px rgba(217, 164, 91, 0.45);
}

.marquee-item em {
  font-style: normal;
  font-size: 14px;
  color: var(--gold);
}

@keyframes scroll {
  to {
    transform: translateX(-50%);
  }
}
</style>
