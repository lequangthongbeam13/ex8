import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'], // text = console table, lcov = file for Coveralls
      include: ['src/**/*.js'],
    },
  },
});
