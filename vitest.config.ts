import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    // Database test files create a fresh database in beforeAll, which can exceed
    // the 10s default under full-suite load. Finite, so a real hang still fails.
    hookTimeout: 60_000,
  },
});
