import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)

// 滚动进入视口时添加 .is-visible
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        io.unobserve(entry.target)
      }
    }
  },
  { threshold: 0.15 }
)

app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = binding.value
    io.observe(el)
  }
})

app.mount('#app')
