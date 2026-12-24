import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { allThemes } from '../../../.storybook/all-themes';

interface Args {
  label: string;
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled: boolean;
}

const button = ({ label, variant, size, disabled }: Args) =>
  html`<axion-button variant=${variant} size=${size} ?disabled=${disabled}
    >${label}</axion-button
  >`;

export default {
  title: 'Button',
  component: 'axion-button',
  render: button,
  args: { label: 'Save', variant: 'primary', size: 'md', disabled: false },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component: `A native \`<button>\` inside the component, so it behaves like one.

**Keyboard**: Tab moves focus to it, Enter and Space activate it. A disabled button cannot be focused.

**Accessibility**: the text is the accessible name. \`type="submit"\` and \`type="reset"\` act on the surrounding form, and a \`<fieldset disabled>\` disables it. Movement is turned off when the user asks for reduced motion.`,
      },
    },
  },
} satisfies Meta<Args>;

type Story = StoryObj<Args>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: (args) =>
    html`${(['sm', 'md', 'lg'] as const).map((size) =>
      button({ ...args, size, label: size }),
    )}`,
};

/** Every variant in the base and Wings themes, light and dark. */
export const Themes: Story = {
  render: (args) =>
    allThemes(
      () =>
        html`${(['primary', 'secondary', 'ghost'] as const).map((variant) =>
          button({ ...args, variant, label: variant }),
        )}`,
    ),
};
