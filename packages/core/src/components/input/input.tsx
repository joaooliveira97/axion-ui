import {
  AttachInternals,
  Component,
  Element,
  h,
  Host,
  Prop,
  State,
} from '@stencil/core';

/**
 * A text field with its label, hint and error. It takes part in forms like a native `<input>`:
 * its value is submitted under `name`, `required` and the type's own rules block submission, and
 * a form reset restores the first value.
 */
@Component({
  tag: 'axion-input',
  styleUrl: 'input.scss',
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class Input {
  @Element() el!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The visible label, also the field's accessible name. Required. */
  @Prop() label!: string;
  /** Help text under the field. Hidden while there is an error. */
  @Prop() hint?: string;
  /**
   * Error message. Marks the field invalid and blocks form submission until the user changes the
   * value. Setting it again, even to the same message, blocks the current value. Clear it when the
   * value is fixed.
   */
  @Prop()
  get error(): string | undefined {
    return this.errorMessage;
  }
  set error(message: string | undefined) {
    this.errorMessage = message;
    this.errorValue = this.value;
  }
  @Prop({ mutable: true }) value = '';
  @Prop() name?: string;
  @Prop() type: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' =
    'text';
  @Prop() placeholder?: string;
  @Prop() autocomplete?: string;
  @Prop() required = false;
  @Prop({ reflect: true }) disabled = false;

  /** Disabled by a `<fieldset disabled>` around it. */
  @State() fieldsetDisabled = false;

  private field?: HTMLInputElement;
  private defaultValue = '';
  /** The value the error was given for: once the user edits it, the form can be sent again. */
  private errorValue = '';
  private errorMessage?: string;

  componentWillLoad() {
    this.defaultValue = this.value;
    this.errorValue = this.value;
    if (!this.label) {
      console.warn(
        'axion-input: set a label, it is the accessible name.',
        this.el,
      );
    }
  }

  componentDidRender() {
    this.sync(); // after a value, required, type or error change has reached the inner field
  }

  formResetCallback() {
    this.value = this.defaultValue;
  }

  formDisabledCallback(disabled: boolean) {
    this.fieldsetDisabled = disabled;
  }

  /** The form sees the inner field's value and validity, and `error` as a custom error. */
  private sync() {
    if (!this.field) return;
    this.internals.setFormValue(this.value);
    if (this.error && this.value === this.errorValue) {
      this.internals.setValidity({ customError: true }, this.error, this.field);
    } else {
      this.internals.setValidity(
        this.field.validity,
        this.field.validationMessage,
        this.field,
      );
    }
  }

  private onInput = (event: Event) => {
    this.value = (event.target as HTMLInputElement).value;
    this.sync(); // now, the form may be checked before the next render
  };

  // `input` is composed and reaches the page on its own, `change` is not.
  private onChange = () => {
    this.el.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // Enter submits the form, like in a native field (the inner field is outside the form). Not
  // while an IME is composing, and only once the event is over, so the page can cancel it.
  private onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    setTimeout(() => {
      if (!event.defaultPrevented) this.internals.form?.requestSubmit();
    });
  };

  render() {
    const message = this.error || this.hint;
    return (
      <Host>
        <label class="label" htmlFor="field">
          {this.label}
        </label>
        <input
          id="field"
          ref={(el) => (this.field = el)}
          class={{ field: true, 'field--invalid': !!this.error }}
          type={this.type}
          name={this.name}
          value={this.value}
          placeholder={this.placeholder}
          autocomplete={this.autocomplete}
          required={this.required}
          disabled={this.disabled || this.fieldsetDisabled}
          aria-invalid={this.error ? 'true' : undefined}
          aria-describedby={message ? 'message' : undefined}
          onInput={this.onInput}
          onChange={this.onChange}
          onKeyDown={this.onKeyDown}
        />
        {message && (
          <p id="message" class={this.error ? 'error' : 'hint'}>
            {message}
          </p>
        )}
      </Host>
    );
  }
}
