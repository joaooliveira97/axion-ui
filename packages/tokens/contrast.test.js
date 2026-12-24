// WCAG 2.2 AA contrast of the semantic colour pairs, for every theme in light and dark mode.
// Run with `npm test`. A theme file only overrides tokens, so each theme is checked as the base
// tokens plus its own.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { URL } from 'node:url';

const dir = new URL('dist/', import.meta.url); // the built CSS, what apps load
const read = (file) =>
  readFileSync(new URL(file, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** `--axion-x: value;` declarations of a stylesheet, later ones winning. */
const declarations = (css) =>
  Object.fromEntries(
    [...css.matchAll(/(--axion-[a-z0-9-]+)\s*:\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].trim(),
    ]),
  );

/** Index of the parenthesis closing the one opened just before `start`. */
function closing(value, start) {
  for (let depth = 1, i = start; i < value.length; i++) {
    if (value[i] === '(') depth++;
    if (value[i] === ')' && --depth === 0) return i;
  }
  throw new Error(`Unbalanced parentheses in ${value}`);
}

/** Splits on commas that are not inside parentheses. */
function args(value) {
  const parts = [''];
  let depth = 0;
  for (const char of value) {
    if (char === '(') depth++;
    if (char === ')') depth--;
    if (char === ',' && depth === 0) parts.push('');
    else parts[parts.length - 1] += char;
  }
  return parts.map((part) => part.trim());
}

/** Substitutes var() and picks the light-dark() branch for the mode. */
function resolve(value, tokens, mode) {
  for (const fn of ['var(', 'light-dark(']) {
    let start;
    while ((start = value.indexOf(fn)) !== -1) {
      const end = closing(value, start + fn.length);
      const [first, second] = args(value.slice(start + fn.length, end));
      const replacement =
        fn === 'var('
          ? (tokens[first] ?? second)
          : mode === 'light'
            ? first
            : second;
      assert.ok(replacement !== undefined, `${first} is not declared`);
      value =
        value.slice(0, start) +
        resolve(replacement, tokens, mode) +
        value.slice(end + 1);
    }
  }
  return value;
}

/** sRGB channels 0-1 of a #hex or hsl() colour. */
function rgb(color) {
  const hex = color.match(/^#([0-9a-f]{6})$/i);
  if (hex)
    return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16) / 255);
  const hsl = color.match(/^hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)$/);
  assert.ok(hsl, `Cannot read the colour ${color}`);
  const [h, s, l] = [Number(hsl[1]), hsl[2] / 100, hsl[3] / 100];
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

const luminance = (color) => {
  const [r, g, b] = rgb(color).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const surfaces = ['surface-app', 'surface-card', 'surface-muted'];
const states = ['success', 'warning', 'error', 'info'];
// [foreground, backgrounds, minimum ratio]
const pairs = [
  ...['text-main', 'text-muted', 'text-primary'].map((fg) => [
    fg,
    surfaces,
    4.5,
  ]),
  [
    'text-on-primary',
    ['action-primary', 'action-primary-hover', 'action-primary-active'],
    4.5,
  ],
  // UI component boundaries and focus indicators (WCAG 1.4.11, 2.4.11). A filled action-primary
  // control is identified by its text or check mark (text-on-primary), so its fill is not checked.
  ...['border-main', 'border-strong', 'border-primary', 'focus-ring-color'].map(
    (fg) => [fg, surfaces, 3],
  ),
  ['state-error', surfaces, 4.5], // also used as text
  ...['success', 'warning', 'info'].map((state) => [
    `state-${state}`,
    surfaces,
    3,
  ]),
  // pressed neutral controls: their text, and the border they switch to
  ...['text-main', 'text-muted', 'text-primary'].map((fg) => [
    fg,
    ['action-neutral-active'],
    4.5,
  ]),
  ['border-strong', ['action-neutral-active'], 3],
  ...states.map((state) => [
    `state-${state}-text`,
    ['surface-card', `state-${state}-subtle`],
    4.5,
  ]),
];

const themes = [
  ['base', {}],
  ...readdirSync(new URL('themes/', dir)).map((file) => [
    file.replace(/\.css$/, ''),
    declarations(read(`themes/${file}`)),
  ]),
];
const base = declarations(read('axion.css'));

for (const [theme, overrides] of themes) {
  const tokens = { ...base, ...overrides };
  for (const mode of ['light', 'dark']) {
    for (const [fg, backgrounds, minimum] of pairs) {
      for (const bg of backgrounds) {
        test(`${theme} ${mode}: ${fg} on ${bg} >= ${minimum}`, () => {
          const [a, b] = [fg, bg].map((name) =>
            resolve(`var(--axion-${name})`, tokens, mode),
          );
          const ratio = contrast(a, b);
          assert.ok(ratio >= minimum, `${a} on ${b} is ${ratio.toFixed(2)}:1`);
        });
      }
    }
  }
}

test('the mode is light unless data-axion-mode asks for dark or auto', () => {
  const css = read('axion.css');
  const scheme = (selector) =>
    css.split(`${selector} {`)[1]?.match(/color-scheme:\s*([^;]+);/)?.[1];
  assert.equal(scheme(':root'), 'light');
  assert.equal(scheme('[data-axion-mode=light]'), 'light');
  assert.equal(scheme('[data-axion-mode=dark]'), 'dark');
  assert.equal(scheme('[data-axion-mode=auto]'), 'light dark');
});

test('contrast() matches the WCAG reference values', () => {
  assert.equal(contrast('#ffffff', '#000000').toFixed(1), '21.0');
  assert.equal(contrast('#767676', '#ffffff').toFixed(2), '4.54');
  assert.equal(contrast('hsl(0 0% 100%)', '#ffffff'), 1);
});
