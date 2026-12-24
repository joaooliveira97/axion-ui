import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { allThemes } from '../../../.storybook/all-themes';

interface Args {
  label: string;
  hint?: string;
  error?: string;
  value: string;
  placeholder?: string;
  type: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url';
  required: boolean;
  disabled: boolean;
}

const input = (args: Args) =>
  html`<axion-input
    label=${args.label}
    hint=${ifDefined(args.hint)}
    error=${ifDefined(args.error)}
    value=${args.value}
    placeholder=${ifDefined(args.placeholder)}
    type=${args.type}
    ?required=${args.required}
    ?disabled=${args.disabled}
  ></axion-input>`;

export default {
  title: 'Input',
  component: 'axion-input',
  render: input,
  args: {
    label: 'Email',
    value: '',
    type: 'email',
    required: false,
    disabled: false,
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url'],
    },
  },
  parameters: {
    docs: {
      description: {
        component: `A native \`<input>\` with its label, hint and error, inside the component.

**Keyboard**: Tab moves focus to the field, Enter submits the surrounding form. A disabled field cannot be focused.

**Accessibility**: \`label\` is required, it is the visible label and the accessible name. The hint or the error is the field's description (\`aria-describedby\`), and an error sets \`aria-invalid\` and blocks submission until the user changes the value. The field takes part in forms: its value is sent under \`name\`, \`required\` and the type's rules (an email address, a URL) block submission, a form reset restores the first value and a \`<fieldset disabled>\` disables it.`,
      },
    },
  },
} satisfies Meta<Args>;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const WithHint: Story = {
  args: { hint: 'We only use it to send the receipt.' },
};
export const WithError: Story = {
  args: { value: 'joao@', error: 'Enter a full email address.' },
};
export const Required: Story = { args: { required: true } };
export const Disabled: Story = {
  args: { value: 'joao@example.com', disabled: true },
};

/** Hint, error and placeholder in the base and Wings themes, light and dark. */
export const Themes: Story = {
  render: (args) =>
    allThemes(
      () =>
        html`${input({ ...args, placeholder: 'name@example.com', hint: 'A hint.' })}
        ${input({ ...args, label: 'With error', value: 'joao@', error: 'An error.' })}`,
    ),
};
