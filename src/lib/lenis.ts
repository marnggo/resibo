import Lenis from 'lenis'
import { moving } from './motion'

/** Gives the mouse wheel a little weight. A higher lerp is lighter. Touch, and the wheel under reduced motion, stay native. */
export const lenis = new Lenis({
  lerp: 0.12,
  smoothWheel: moving(),
  autoRaf: true,
  anchors: true,
  // Lenis would scroll the page behind the notice, which its overflow: hidden stops only for native scrolling.
  virtualScroll: () => !document.querySelector('dialog[open]'),
})
