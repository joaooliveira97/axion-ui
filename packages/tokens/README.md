# Axion UI tokens

Design tokens and themes for Axion UI, written in SCSS and compiled to plain CSS custom properties. They work in any page, with or without a framework, and reach inside the components' Shadow DOM.

## Build

```sh
npm run build -w tokens # compiles src/*.scss to dist/*.css
```

Apps load the CSS from `dist/`, so they do not need Sass.

## Use

```html
<link rel="stylesheet" href="axion.css" />
```

`axion.css` is the base theme. It defines every token the components read, in light and dark mode.

## Light and dark mode

Light is the default. Set `data-axion-mode` on `<html>` or on any element to change it for that element and everything inside it:

| Attribute                 | Result                                |
| ------------------------- | ------------------------------------- |
| none                      | Light                                 |
| `data-axion-mode="dark"`  | Dark                                  |
| `data-axion-mode="auto"`  | Follows the OS setting                |
| `data-axion-mode="light"` | Light, inside a dark part of the page |

```html
<html data-axion-mode="auto"></html>
```

## Themes

A theme is a small CSS file that redefines the semantic tokens. Load it after `axion.css` and turn it on with `data-axion-theme`:

```html
<link rel="stylesheet" href="axion.css" />
<link rel="stylesheet" href="themes/wings.css" />

<html data-axion-theme="wings"></html>
```

Each theme has a light and a dark version, so the theme and the mode can be combined freely. A theme can also be set on one part of the page.

| Theme   | Look                                 |
| ------- | ------------------------------------ |
| (base)  | Blue on cool grey                    |
| `wings` | Deep racing green with a lime accent |

## Customize

Redefine semantic tokens in your own CSS. The tokens sit in the `axion` cascade layer, so any rule of yours wins, whatever the load order:

```css
:root {
  --axion-action-primary: light-dark(#7c3aed, #a78bfa);
  --axion-font-family: 'Atkinson Hyperlegible', sans-serif;
}
```

Use `light-dark(light, dark)` for colours that should change with the mode. A token that is derived from another one (`--axion-focus-ring` uses `--axion-surface-card`) is computed where it is declared, so when you override tokens on an element other than `:root`, declare the derived ones there too, as `src/themes/wings.scss` does.

The three tiers:

- **Primitives** (`--axion-color-primary-500`, `--axion-spacing-unit`): raw values. Components never read them. `--axion-hue-primary` recolours the whole primary scale of the base theme.
- **Semantic** (`--axion-action-primary`, `--axion-text-muted`): named by intent. This is the public API to theme.
- **Component** (`--axion-button-bg`): never declared by the tokens package. Each component reads them with a semantic fallback, so you can set one to change a single component.

## Accessibility

Every theme in this package is checked by `npm test` for WCAG 2.2 AA contrast in light and dark mode: text at least 4.5:1, control borders and focus rings at least 3:1, on every surface. When you choose your own colours, checking their contrast is up to you. The ratio each token was chosen for is written next to it in the CSS.

Transitions and animations finish instantly when the user asks for reduced motion.

## Browser support

The tokens use `light-dark()`, supported by every major browser since 2024.
