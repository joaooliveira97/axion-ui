import {
  AttachInternals,
  Component,
  Element,
  h,
  Prop,
  State,
} from '@stencil/core';

/**
 * A button. Its text (the default slot) is its accessible name.
 */
@Component({
  tag: 'axion-button',
  styleUrl: 'button.scss',
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class Button {
  @Element() el!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  @Prop() variant: 'primary' | 'secondary' | 'ghost' = 'primary';
  @Prop() size: 'sm' | 'md' | 'lg' = 'md';
  /** `submit` and `reset` act on the form the button is in, like a native button. */
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';
  @Prop({ reflect: true }) disabled = false;

  /** Disabled by a `<fieldset disabled>` around it. */
  @State() fieldsetDisabled = false;

  componentDidLoad() {
    if (!this.el.textContent?.trim()) {
      console.warn(
        'axion-button: give it a text, it is the accessible name.',
        this.el,
      );
    }
  }

  formDisabledCallback(disabled: boolean) {
    this.fieldsetDisabled = disabled;
  }

  // The inner <button> is in the shadow root, outside the form, so the host submits or resets it,
  // once the click is over and only if the page did not cancel it, like a native button.
  private onClick = (event: MouseEvent) => {
    setTimeout(() => {
      // the page may also have disabled or removed it during the click, as a native button checks
      const disabled = this.disabled || this.fieldsetDisabled;
      if (event.defaultPrevented || disabled || !this.el.isConnected) return;
      const form = this.internals.form;
      if (this.type === 'submit') form?.requestSubmit();
      if (this.type === 'reset') form?.reset();
    });
  };

  render() {
    return (
      <button
        class={`button button--${this.variant} button--${this.size}`}
        type="button"
        disabled={this.disabled || this.fieldsetDisabled}
        onClick={this.onClick}
      >
        <slot />
      </button>
    );
  }
}
