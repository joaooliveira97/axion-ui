<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/axion-logo-dark.svg">
    <img src="brand/axion-logo.svg" alt="Axion UI" width="260">
  </picture>
</p>

# Axion UI

An accessible, themeable design system built as Web Components with [Stencil](https://stenciljs.com/), so the same components work in plain HTML, Angular, React, Vue or any other framework.

> [!WARNING]
> Axion UI is in early development. No packages have been published yet, and components and APIs may still change before the first release.

## Goals

- **Accessible by default**: every component meets WCAG 2.2 AA, in light and dark themes.
- **Themeable with tokens**: the look is driven by CSS custom properties, so you can theme it without touching component code.
- **Framework-agnostic**: Web Components at the core, with an Angular wrapper for forms (`ngModel` and reactive forms).

## Planned packages

| Package   | What it is                                          |
| --------- | --------------------------------------------------- |
| `tokens`  | Design tokens and themes as CSS custom properties   |
| `core`    | The Web Components, usable in any page or framework |
| `angular` | Angular wrapper over `core`, with forms support     |

Package names and the npm scope are not final yet.

## Requirements

Node.js 24 or later (see `.nvmrc`).

## Development

```sh
npm ci                # install dependencies
npm run lint          # ESLint
npm run format        # format with Prettier (format:check only checks)
npm run typecheck     # TypeScript
npm test              # tests: contrast of every theme, components and axe on every story
npm run storybook -w core  # Storybook at http://localhost:6006
```

The component tests run in headless Chromium. The first time, install it with `npx playwright install chromium-headless-shell`.

CI runs `format:check`, `lint`, `typecheck` and `test` on every pull request and on `main`.

## Contributing

The project is not taking outside contributions yet. Issues with bugs or ideas are welcome. Rules for working on the code are in [AGENTS.md](AGENTS.md).

## AI usage

Axion UI is built with the help of AI tools (Claude Code). All changes are reviewed and approved by the maintainer.

## License

The code is released under the [MIT License](LICENSE).

The Axion name and logo (the files in `brand/`) are not covered by the MIT License and may not be used to imply endorsement or for other projects without permission.
