import { moving } from './motion'

/** Copies text and shows the result on the button for two seconds. */
export async function copyText(button: HTMLButtonElement, text: string) {
  const label = (button.dataset.label ??= button.textContent!.trim())
  const ok = await navigator.clipboard.writeText(text).then(() => true, () => false)
  button.textContent = ok ? 'Copied' : 'Copy failed'
  if (moving()) button.animate({ scale: [1, 1.08, 1] }, 260)
  setTimeout(() => (button.textContent = label), 2000)
}
