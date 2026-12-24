import { html, type TemplateResult } from 'lit';

/**
 * Renders the same content in every theme and mode side by side, so axe checks the contrast of
 * all of them in one story.
 */
export const allThemes = (content: () => TemplateResult) =>
  html`<div style="display: grid; gap: 1rem">
    ${['base', 'wings'].flatMap((theme) =>
      ['light', 'dark'].map(
        (mode) =>
          html`<section
            data-axion-theme=${theme}
            data-axion-mode=${mode}
            aria-label="${theme} ${mode}"
            style="display: flex; flex-wrap: wrap; align-items: start; gap: 1rem; padding: 1rem; background: var(--axion-surface-app); color: var(--axion-text-main)"
          >
            ${content()}
          </section>`,
      ),
    )}
  </div>`;
