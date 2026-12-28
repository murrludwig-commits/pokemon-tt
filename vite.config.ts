import { defineConfig } from 'vitest/config';
export default defineConfig({
  base: './',
  build: { target: 'es2021', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 },
  test: { include: ['tests/**/*.test.ts'], testTimeout: 60000 },
});
