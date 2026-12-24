import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { moving } from './motion'

/** Moves parts from a starting place to where they belong while they scroll up the screen. */
function settle(targets: string | Element, from: gsap.TweenVars, trigger: string | Element = targets, end = 'top 40%') {
  if (typeof trigger === 'string' && !document.querySelector(trigger)) return
  gsap.from(targets, { ease: 'power1.out', ...from, scrollTrigger: { trigger, start: 'top bottom', end, scrub: 0.6, invalidateOnRefresh: true } })
}

if (moving()) {
  gsap.registerPlugin(ScrollTrigger, SplitText)

  // Headings below the first screen rise into place line by line.
  document.querySelectorAll<HTMLElement>('main h2, footer h2').forEach((h2) => {
    if (h2.closest('.body, .page') || h2.getBoundingClientRect().top < innerHeight) return
    // A line break that is hidden on small screens would still split the line.
    h2.querySelectorAll('br').forEach((br) => getComputedStyle(br).display === 'none' && br.remove())
    SplitText.create(h2, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'line',
      autoSplit: true,
      onSplit: (split) =>
        gsap.from(split.lines, {
          yPercent: 115,
          rotation: 3,
          transformOrigin: '0 100%',
          duration: 1,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: h2, start: 'top 88%', once: true },
          onComplete: () => split.revert(),
        }),
    })
  })

  // The page changes height when the slider adds rows to the estimate, so the scenes are measured again.
  let height = 0
  let timer = 0
  new ResizeObserver(([{ contentRect }]) => {
    if (height && Math.abs(contentRect.height - height) > 1) {
      clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    }
    height = contentRect.height
  }).observe(document.querySelector('main')!)

  const mm = gsap.matchMedia()
  mm.add({ wide: '(min-width: 1080px)', small: '(max-width: 1079.98px)' }, ({ conditions }) => {
    const wide = conditions!.wide
    const far = wide ? 1 : 0.4

    // Home: a loose pile of paper straightens into three columns.
    if (wide) {
      settle('.docs .handwritten .clip', { x: 330, y: 190, rotation: -13 }, '.docs')
      settle('.docs .receipt .clip', { y: 90, rotation: 5 }, '.docs')
      settle('.docs .pdf .clip', { x: -330, y: 230, rotation: 14 }, '.docs')
    } else settle('.docs table', { y: 70, rotation: -4 }, '.docs', 'top 55%')

    // Home: the request comes in from the left, and the response from the right.
    settle('.request .tabs', { x: wide ? -160 : 0, y: 60 * far, rotation: wide ? -4 : 0 }, '.request .tabs', 'top 60%')
    settle('.response', { x: wide ? 200 : 0, y: 120 * far, rotation: wide ? 4 : 0 }, '.response')

    // Home and accuracy: the grids climb at different speeds until they line up.
    settle('.grids li', { y: (i) => (wide ? 90 + i * 85 : 60) }, '.grids', wide ? 'top 45%' : 'top 60%')
    settle('.limits > div', { y: (i) => (wide ? 80 + i * 110 : 50) }, '.limits', 'top 45%')
    settle('.heat .thumb', { rotation: (i) => [-14, 11, -9][i], x: -60, scale: 0.7 }, '.heat', 'top 30%')

    // Home: the price card opens up while the bands slide in beside it.
    settle('.pair > .price', { scale: 0.72, rotation: wide ? -5 : 0, y: 120 * far }, '.pair > .price')
    if (wide) settle('.pair .bands li', { x: (i) => 160 + i * 90 }, '.pair > .price')

    // Pricing: the estimate lands on the page like a sheet of paper.
    settle('.estimate .paper', { y: 220 * far, rotation: wide ? 11 : 4, scale: 0.9 }, '.estimate .paper')
    settle('.questions > div', { y: (i) => 50 + (i % 2) * 70 * far }, '.questions', 'top 60%')
    settle('.method dl > div', { x: (i) => (wide ? 90 + i * 60 : 0), y: 40 }, '.method dl', 'top 50%')

    // Docs: the code for each step slides in from the side.
    document.querySelectorAll('.body li .code').forEach((code) => settle(code, { x: wide ? 140 : 0, y: 40 }, code, 'top 65%'))

    // Every page: the footer is uncovered as the page lifts off it.
    if (document.querySelector('footer'))
      gsap.from('footer .wrap', { yPercent: -45, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } })
  })
}
