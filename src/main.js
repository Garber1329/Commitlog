import './style.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/experience.css'
import './styles/Skilss.css'
import './styles/open-source.css'
import './styles/contact.css'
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
