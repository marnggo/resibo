/** True unless the visitor asked for less motion. The class is set in the page head. */
export const moving = () => document.documentElement.classList.contains('motion')

/** Calls draw with an eased 0 to 1, and returns a function that stops it. */
export function tween(ms: number, draw: (t: number) => void) {
  const start = performance.now()
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms))
    if (t < 1) frame = requestAnimationFrame(step)
    draw(1 - (1 - t) ** 3)
  })
  return () => cancelAnimationFrame(frame)
}

/** Plays an element's scroll animation again. */
export function replay(el: Element) {
  el.classList.remove('seen')
  void (el as HTMLElement).offsetWidth
  el.classList.add('seen')
}

/** Pointing at anything with data-i marks everything in the root that shares its number. */
export function linkParts(root: Element) {
  const mark = (i?: string) => {
    root.classList.toggle('pointing', i !== undefined)
    root.querySelectorAll<HTMLElement>('[data-i]').forEach((el) => el.classList.toggle('hot', el.dataset.i === i))
  }
  root.addEventListener('pointerover', (e) => mark((e.target as Element).closest<HTMLElement>('[data-i]')?.dataset.i))
  root.addEventListener('pointerleave', () => mark())
}
