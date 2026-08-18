<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeStrip from './components/MarqueeStrip.vue'
import MegaGate from './components/MegaGate.vue'
import StructureGallery from './components/StructureGallery.vue'
import ManifestoSection from './components/ManifestoSection.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <div class="site">
    <div class="grain" aria-hidden="true"></div>
    <NavBar />
    <main>
      <HeroSection />
      <MarqueeStrip />
      <MegaGate />
      <StructureGallery />
      <ManifestoSection />
    </main>
    <FooterSection />
  </div>
</template>
