import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    // Each test file gets its own jsdom environment. With one worker per CPU
    // (8+), peak memory in a memory-limited container can get workers
    // SIGKILLed, so bound the number of parallel jsdom environments.
    maxWorkers: 4,
  },
});
