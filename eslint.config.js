import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['**/dist', '**/storybook-static', '**/components.d.ts']),
  js.configs.recommended,
  tseslint.configs.strict,
  {
    // Stencil's JSX factory: imported in every component, used by the compiled JSX
    files: ['**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { varsIgnorePattern: '^h$' },
      ],
    },
  },
  {
    // a query that returns null fails the test anyway
    files: ['**/*.test.ts'],
    rules: { '@typescript-eslint/no-non-null-assertion': 'off' },
  },
  prettier,
);
