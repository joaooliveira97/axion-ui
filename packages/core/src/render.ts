import { expect } from 'vitest';

/** Test helper: puts the markup in the page and waits until every Axion component has rendered. */
export async function render(markup: string) {
  document.body.innerHTML = markup;
  const hosts = [...document.body.querySelectorAll('*')].filter((el) =>
    el.localName.startsWith('axion-'),
  );
  await expect
    .poll(() => hosts.every((el) => el.classList.contains('hydrated')))
    .toBe(true);
}
