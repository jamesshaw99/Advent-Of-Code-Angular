import { defineConfig } from 'vitest/config';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [angular()],
        test: {
          name: 'frontend',
          globals: true,
          setupFiles: ['src/test-setup.ts'],
          environment: 'jsdom',
          include: ['src/**/*.spec.ts'],
        },
      },
      {
        test: {
          name: 'backend',
          globals: true,
          environment: 'node',
          include: ['backend/**/*.spec.js'],
        },
      },
    ],
  },
});
