import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Allow JSX inside .js files, because the task asks for WeatherMoodWidget.js
export default defineConfig({
  plugins: [react({ include: /\.(js|jsx)$/ })],
  esbuild: { loader: 'jsx', include: /src\/.*\.js$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } }
})
