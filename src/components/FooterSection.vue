<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-moon mono" aria-hidden="true">
      <pre>
        .  ·  :  ~  +  *  #  @
      @ # * + ~ : ·  .  ·  :  ~  +  *  #  @
        .  ·  :  ~  +  *  #  @
      </pre>
    </div>
    <h2 class="footer-title">巨构幻想</h2>
    <p class="footer-sub mono">MEGASTRUCTURE FANTASY — CHAR DARK MOON · WARM REMAKE</p>
    <div class="footer-links mono">
      <a href="#hero">序章</a>
      <a href="#gate">巨门</a>
      <a href="#archive">结构档案</a>
      <a href="#manifesto">宣言</a>
    </div>
    <p class="footer-copy mono">© {{ year }} 巨构幻想委员会 · 以字符为砖，以月光为浆</p>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  padding: 12vh 6vw 8vh;
  text-align: center;
  border-top: 1px solid var(--line);
  background: linear-gradient(#150b05, #0d0603);
  overflow: hidden;
}

.footer-moon pre {
  margin: 0 auto 5vh;
  font-size: 12px;
  line-height: 1.7;
  letter-spacing: 0.5em;
  color: var(--rust);
  opacity: 0.7;
}

.footer-title {
  margin: 0;
  font-size: clamp(64px, 12vw, 170px);
  font-weight: 900;
  letter-spacing: 0.1em;
  line-height: 1.1;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(217, 164, 91, 0.4);
  transition: color 0.6s;
}

.footer-title:hover {
  color: rgba(217, 164, 91, 0.1);
}

.footer-sub {
  margin: 3vh 0 5vh;
  font-family: var(--display);
  font-style: italic;
  font-size: 15px;
  letter-spacing: 0.28em;
  color: var(--gold);
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 36px;
  margin-bottom: 6vh;
}

.footer-links a {
  font-size: 12px;
  letter-spacing: 0.25em;
  color: var(--ink-dim);
  transition: color 0.3s;
}

.footer-links a:hover {
  color: var(--amber);
}

.footer-copy {
  font-size: 10px;
  letter-spacing: 0.25em;
  color: var(--rust);
}
</style>
