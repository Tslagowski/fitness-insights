import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

// Database files each start their own PGlite (see tests/fixtures/database.ts),
// so peak memory scales with the number of concurrent files. Cap those files
// at a small fixed worker count; every other file keeps the default parallelism.
const databaseFiles = ['tests/access.test.ts', 'tests/*-database.test.ts'];

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    projects: [
      {
        extends: true,
        test: {
          name: 'database',
          include: databaseFiles,
          maxWorkers: 2,
          sequence: { groupOrder: 1 },
        },
      },
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['tests/**/*.test.ts'],
          exclude: databaseFiles,
        },
      },
    ],
  },
});
