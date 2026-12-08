import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // Each database test file boots an embedded PostgreSQL and runs every migration in beforeAll, which can
  // take longer than the 10 s default when many files start at once.
  test: { environment: 'jsdom', include: ['tests/**/*.test.ts'], hookTimeout: 60_000 },
});
