# Axion UI core

The Axion UI components: Web Components built with [Stencil](https://stenciljs.com/), with Shadow DOM, styled only with the tokens of the `tokens` package.

| Tag            | What it is                                                    |
| -------------- | ------------------------------------------------------------- |
| `axion-button` | A button, in `primary`, `secondary` and `ghost`, three sizes  |
| `axion-input`  | A text field with its label, hint and error, part of the form |

Both wrap the native element, so keyboard, focus and screen reader behaviour come from the browser, and both take part in native forms (`ElementInternals`).

## Use

Load the tokens and import the components you use. Each module defines its tag:

```html
<link rel="stylesheet" href="axion.css" />
<script type="module">
  import 'core/dist/components/axion-button.js';
  import 'core/dist/components/axion-input.js';
</script>

<form>
  <axion-input label="Email" name="email" type="email" required></axion-input>
  <axion-button type="submit">Subscribe</axion-button>
</form>
```

## Development

```sh
npm run storybook -w core  # builds the tokens and the components, then opens Storybook
npm test -w core           # component tests, and axe on every story, in headless Chromium
```

Storybook has a toolbar to switch between light and dark and between the base and Wings themes. Each component also has a `Themes` story that shows all of them at once.
