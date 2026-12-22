import {defineConfig} from 'vitest/config';

// studio/ tests run with Node's own test runner (cd studio && npm test).
export default defineConfig({
  test: {exclude: ['studio/**', '**/node_modules/**', '**/dist/**']},
});
