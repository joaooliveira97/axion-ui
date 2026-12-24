import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Both projects run in headless Chromium against the built components (`npm run build`).
const browser = () => ({
  enabled: true,
  headless: true,
  provider: playwright(),
  instances: [{ browser: 'chromium' as const }],
});

export default defineConfig({
  test: {
    projects: [
      {
        // accessible names, ARIA states, keyboard and forms: src/**/*.test.ts
        test: {
          name: 'components',
          include: ['src/**/*.test.ts'],
          setupFiles: ['./vitest.setup.ts'],
          browser: browser(),
        },
      },
      {
        // every story renders and passes axe (preview.ts sets a11y.test to 'error')
        plugins: [storybookTest()],
        test: { name: 'stories', browser: browser() },
      },
    ],
  },
});
