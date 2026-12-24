const base = import.meta.env.PUBLIC_API_URL

/** Without an account API the site is a demo: nothing leaves the browser, and the pages say so. */
export const demo = !base

/** An example key, hidden after its first letters as a real one would be. */
const exampleKey = () => `rsb_${Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => (n % 36).toString(36)).join('')}••••••••`

/** Posts to the account API, or answers like it in the demo. */
export async function post(path: string, body: object = {}): Promise<Record<string, string>> {
  if (demo) {
    await new Promise((done) => setTimeout(done, 500))
    return path === '/keys/replace' ? { key: exampleKey() } : {}
  }
  let res: Response
  try {
    res = await fetch(base + path, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new Error('We could not reach Resibo. Check your connection and try again.')
  }
  if (!res.ok) throw new Error('That did not go through. Try again in a minute.')
  return res.json().catch(() => ({}))
}

/** Runs an action from a button, and reports the result in a status line. */
export async function act(button: HTMLButtonElement, status: HTMLElement, action: () => Promise<string>) {
  button.disabled = true
  status.textContent = ''
  try {
    status.textContent = await action()
  } catch (e) {
    status.textContent = (e as Error).message
  } finally {
    button.disabled = false
  }
}
