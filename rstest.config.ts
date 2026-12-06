// rstest.config.ts: unit and component tests in happy-dom (src/**/*.test.ts[x]).
import { pluginReact } from '@rsbuild/plugin-react';
import { defineConfig } from '@rstest/core';

export default defineConfig({
  name: 'unit',
  globals: true,
  passWithNoTests: false,
  testEnvironment: 'happy-dom',
  include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  plugins: [pluginReact()],
});
