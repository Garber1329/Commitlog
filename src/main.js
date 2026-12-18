import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'

const partials = import.meta.glob('./partials/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
})

document.querySelectorAll('[data-partial]').forEach((container) => {
  const name = container.dataset.partial
  const partial = partials[`./partials/${name}.html`]

  if (typeof partial !== 'string') {
    throw new Error(`Missing HTML partial: ${name}`)
  }

  container.innerHTML = partial
})
