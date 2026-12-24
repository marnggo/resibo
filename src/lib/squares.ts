import { moving, tween } from './motion'

interface Grid {
  swell: SVGPathElement
  cols: number
  pitch: number
  size: number
}

/** Enlarges the squares around a point. `grow` turns a distance in squares into 0 to 1. */
function swell({ swell, cols, pitch, size }: Grid, x: number, y: number, reach: number, grow: (distance: number) => number) {
  let d = ''
  for (let row = Math.max(0, Math.floor(y - reach)); row <= Math.min(1000 / cols - 1, y + reach); row++)
    for (let col = Math.max(0, Math.floor(x - reach)); col <= Math.min(cols - 1, x + reach); col++) {
      const extra = grow(Math.hypot(col - x, row - y)) * (pitch - size + 1)
      if (extra <= 0.1) continue
      const side = size + extra
      d += `M${col * pitch - extra / 2} ${row * pitch - extra / 2}h${side}v${side}h-${side}z`
    }
  swell.setAttribute('d', d)
}

/** The squares rise under the pointer, and a press sends a ring out through them. */
export function feel(svg: SVGSVGElement) {
  const { cols, pitch, size } = svg.dataset
  const grid: Grid = { swell: svg.querySelector('.swell')!, cols: Number(cols), pitch: Number(pitch), size: Number(size) }
  let stop: (() => void) | undefined
  let ringing = false
  const at = (e: PointerEvent) => {
    const box = svg.getBoundingClientRect()
    const scale = svg.viewBox.baseVal.width / box.width
    return [((e.clientX - box.left) * scale - grid.size / 2) / grid.pitch, ((e.clientY - box.top) * scale - grid.size / 2) / grid.pitch]
  }
  svg.addEventListener('pointermove', (e) => {
    if (ringing || e.pointerType === 'touch') return
    const [x, y] = at(e)
    swell(grid, x, y, 4, (d) => 1 - d / 4)
  })
  svg.addEventListener('pointerleave', () => ringing || grid.swell.setAttribute('d', ''))
  svg.addEventListener('pointerdown', (e) => {
    if (!moving()) return
    const [x, y] = at(e)
    stop?.()
    ringing = true
    stop = tween(700, (t) => {
      swell(grid, x, y, t * 16 + 2, (d) => (1 - t) * 1.6 * (1 - Math.abs(d - t * 16) / 2))
      if (t === 1) ringing = false
    })
  })
}

/** Reads a grid from top to bottom, so each number goes up as its next square is found. */
export function tally(root: Element) {
  const paths = [...root.querySelectorAll<SVGPathElement>('[data-cells]')].map((path) => {
    const cells = path.getAttribute('d')!.match(/M[^M]+/g) ?? []
    return { path, cells, kind: path.dataset.cells, bottom: path.ownerSVGElement!.viewBox.baseVal.height }
  })
  const counts = [...root.querySelectorAll<HTMLElement>('[data-tally]')]
  tween(1400, (t) => {
    const found: Record<string, number> = {}
    for (const { path, cells, kind, bottom } of paths) {
      const n = t === 1 ? cells.length : cells.filter((c) => Number(c.split(/[ h]/)[1]) <= bottom * t).length
      path.setAttribute('d', cells.slice(0, n).join(''))
      found[kind!] = n
    }
    counts.forEach((el) => (el.textContent = String(found[el.dataset.tally!] ?? 0)))
  })
}
