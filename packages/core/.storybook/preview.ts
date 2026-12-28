import type { Preview } from '@storybook/web-components-vite';
import '../../tokens/dist/axion.css';
import '../../tokens/dist/themes/wings.css';
import './preview.css';
import { ModeDocsContainer } from './docs-container';

// The built components (`npm run build`), each module defines its tag.
import.meta.glob('../dist/components/axion-*.js', { eager: true });

export default {
  tags: ['autodocs'],
  parameters: {
    // axe runs on every story, in the a11y panel and in `npm test`: any violation fails.
    a11y: { test: 'error' },
    docs: { container: ModeDocsContainer },
  },
  globalTypes: {
    mode: {
      description: 'Light or dark mode',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Theme',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'base', title: 'Base' },
          { value: 'wings', title: 'Wings' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light', theme: 'base' },
  decorators: [
    (story, { globals }) => {
      const root = document.documentElement;
      root.dataset['axionMode'] = globals['mode'];
      if (globals['theme'] === 'base') delete root.dataset['axionTheme'];
      else root.dataset['axionTheme'] = globals['theme'];
      return story();
    },
  ],
} satisfies Preview;
