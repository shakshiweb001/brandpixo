import { fileURLToPath, URL } from 'node:url';
import { defineConfig, normalizePath } from 'vite';
import react from '@vitejs/plugin-react';

// Folders beside src that the dev server does not need to watch. The full path matters:
// a loose "**/art/**" would also hide new pictures in public/art, and they would not load.
const folder = (name) => `${normalizePath(fileURLToPath(new URL(name, import.meta.url)))}/**`;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { port: 5180, watch: { ignored: [folder('art'), folder('build')] } },
  preview: { port: 5181 },
  build: { outDir: 'build' },
});
