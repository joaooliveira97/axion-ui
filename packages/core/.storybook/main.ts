import type { StorybookConfig } from '@storybook/web-components-vite';

export default {
  framework: '@storybook/web-components-vite',
  stories: ['../src/**/*.stories.ts'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  // Vite's default CSS target rewrites light-dark() for older browsers, and the rewrite resolves
  // the tokens on :root, so data-axion-mode on a part of the page stops working.
  viteFinal: (config) => ({
    ...config,
    build: {
      ...config.build,
      cssTarget: ['chrome123', 'firefox120', 'safari17.5'],
    },
  }),
} satisfies StorybookConfig;
