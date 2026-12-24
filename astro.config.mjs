import { defineConfig } from 'astro/config'

// SITE_URL is the public address, for example https://resibo.ph. Canonical links and share images need it.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
})
