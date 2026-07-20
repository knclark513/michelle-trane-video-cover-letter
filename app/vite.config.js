import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built deck works when opened from any static host
// (or a subfolder), which is how Michelle will publish / screen-record it.
export default defineConfig({
  base: './',
  plugins: [react()],
})
