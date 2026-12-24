/** Puts a path under the site's base, which on GitHub Pages is the name of the repository. */
export const to = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path
export const SIGN_UP = to('/get-an-api-key')
