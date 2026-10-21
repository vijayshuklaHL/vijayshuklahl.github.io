import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  // Bundle every dependency into the SSR build used for prerendering,
  // so Node never has to resolve CommonJS/ESM packages on its own.
  ssr: { noExternal: true },
})
