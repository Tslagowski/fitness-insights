import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // The *-database tests start an embedded PGlite and replay every migration in beforeAll,
  // which can exceed Vitest's 10s default in slow or CPU-limited containers. Still bounded.
  // maxWorkers caps parallel PGlite instances: 8 at once got workers OOM-killed (SIGKILL) in an 8 GB container.
  test: { environment: 'jsdom', include: ['tests/**/*.test.ts'], hookTimeout: 120_000, maxWorkers: 4 },
});
