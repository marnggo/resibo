import { moving, tween } from './motion'
import { feel, tally } from './squares'

/** Counts a figure such as ₱58,850 up from zero, keeping its format. */
function countUp(el: HTMLElement) {
  const text = el.textContent!
  const figure = text.match(/[\d,.]*\d/)![0]
  const digits = figure.split('.')[1]?.length ?? 0
  const value = Number(figure.replaceAll(',', ''))
  tween(900, (t) => {
    const now = (value * t).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
    el.textContent = t === 1 ? text : text.replace(figure, now)
  })
}

if (moving()) {
  // Each data-see part plays once, when its top is a fifth of the way up the screen.
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        watcher.unobserve(target)
        target.classList.add('seen')
        target.dispatchEvent(new Event('seen'))
        if (target.querySelector('[data-cells]')) tally(target)
        target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
      }
    },
    { rootMargin: '0px 0px -20% 0px' },
  )
  const start = () => document.querySelectorAll('[data-see]').forEach((el) => watcher.observe(el))
  if (document.documentElement.classList.contains('notice')) addEventListener('notice-closed', start, { once: true })
  else start()
}
document.querySelectorAll<SVGSVGElement>('svg[data-pitch]').forEach(feel)
document.documentElement.dataset.motion = 'ready'
