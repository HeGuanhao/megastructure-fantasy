<script setup>
const links = [
  { label: '序章', en: 'PROLOGUE', href: '#hero' },
  { label: '巨门', en: 'GATE', href: '#gate' },
  { label: '结构档案', en: 'ARCHIVE', href: '#archive' },
  { label: '宣言', en: 'MANIFESTO', href: '#manifesto' }
]
</script>

<template>
  <header class="nav">
    <a class="brand" href="#hero">
      <span class="brand-mark mono">月</span>
      <span class="brand-text">
        巨构幻想
        <em class="mono">MEGASTRUCTURE FANTASY</em>
      </span>
    </a>
    <nav class="nav-links">
      <a v-for="l in links" :key="l.href" :href="l.href" class="nav-link">
        <span>{{ l.label }}</span>
        <span class="mono nav-link-en">{{ l.en }}</span>
      </a>
    </nav>
    <a class="nav-cta mono" href="#gate">ENTER ↘</a>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 4vw;
  background: rgba(21, 11, 5, 0.55);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  font-size: 18px;
  color: var(--amber);
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  box-shadow: 0 0 18px rgba(255, 150, 70, 0.25) inset;
}

.brand-text {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.14em;
  line-height: 1.2;
}

.brand-text em {
  display: block;
  font-family: var(--display);
  font-style: italic;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--gold);
}

.nav-links {
  display: flex;
  gap: 34px;
}

.nav-link {
  position: relative;
  font-size: 14px;
  letter-spacing: 0.2em;
  color: var(--ink-dim);
  transition: color 0.3s;
}

.nav-link-en {
  position: absolute;
  left: 0;
  top: 100%;
  font-size: 8px;
  letter-spacing: 0.28em;
  opacity: 0;
  transition: opacity 0.3s;
  color: var(--copper);
}

.nav-link:hover {
  color: var(--amber);
}

.nav-link:hover .nav-link-en {
  opacity: 1;
}

.nav-cta {
  font-size: 12px;
  letter-spacing: 0.25em;
  color: var(--gold);
  padding: 9px 18px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  transition:
    background 0.3s,
    color 0.3s;
}

.nav-cta:hover {
  background: var(--gold);
  border-color: var(--gold);
  color: #1a0e06;
}

@media (max-width: 860px) {
  .nav-links {
    display: none;
  }
}
</style>
