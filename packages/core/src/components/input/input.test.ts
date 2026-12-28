import { expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from '../../render';

test('the label is the accessible name, the hint its description', async () => {
  await render(
    '<axion-input label="Email" hint="For the receipt."></axion-input>',
  );
  const field = page.getByRole('textbox', { name: 'Email' });
  await expect.element(field).toHaveAccessibleDescription('For the receipt.');
  await expect.element(field).not.toHaveAttribute('aria-invalid');
});

test('an error replaces the hint and marks the field invalid', async () => {
  await render(
    '<axion-input label="Email" hint="For the receipt." error="Enter a full email address."></axion-input>',
  );
  const field = page.getByRole('textbox', { name: 'Email' });
  await expect
    .element(field)
    .toHaveAccessibleDescription('Enter a full email address.');
  await expect.element(field).toHaveAttribute('aria-invalid', 'true');
});

test('typing updates value, sends input and change events', async () => {
  await render('<axion-input label="Name"></axion-input>');
  const el = document.querySelector('axion-input')!;
  const onInput = vi.fn();
  const onChange = vi.fn();
  el.addEventListener('input', onInput);
  el.addEventListener('change', onChange);
  await userEvent.tab();
  await userEvent.keyboard('Ana');
  await userEvent.tab();
  expect(el.value).toBe('Ana');
  expect(onInput).toHaveBeenCalledTimes(3);
  expect(onChange).toHaveBeenCalledOnce();
});

test('it takes part in the form: value, validity, Enter, reset', async () => {
  await render(`<form>
    <axion-input label="Email" name="email" type="email" value="first@example.com" required></axion-input>
  </form>`);
  const form = document.querySelector('form')!;
  const onSubmit = vi.fn((event: Event) => event.preventDefault());
  form.addEventListener('submit', onSubmit);
  const field = page.getByRole('textbox', { name: 'Email' });

  expect(new FormData(form).get('email')).toBe('first@example.com');
  await field.fill('');
  expect(form.checkValidity()).toBe(false); // required
  await field.fill('not-an-email');
  expect(form.checkValidity()).toBe(false); // type="email"
  await field.fill('ana@example.com');
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).get('email')).toBe('ana@example.com');

  await userEvent.keyboard('{Enter}');
  await expect.poll(() => onSubmit.mock.calls.length).toBe(1);

  form.reset();
  await expect.element(field).toHaveValue('first@example.com');
});

test('disabled, or in a disabled fieldset: not focusable and not submitted', async () => {
  await render(`<form>
    <axion-input label="A" name="a" value="1" disabled></axion-input>
    <fieldset disabled><axion-input label="B" name="b" value="2"></axion-input></fieldset>
    <button>After</button>
  </form>`);
  await expect.element(page.getByRole('textbox', { name: 'A' })).toBeDisabled();
  await expect.element(page.getByRole('textbox', { name: 'B' })).toBeDisabled();
  await userEvent.tab();
  await expect
    .element(page.getByRole('button', { name: 'After' }))
    .toHaveFocus();
  expect([...new FormData(document.querySelector('form')!).keys()]).toEqual([]);
});

test('warns when the label is missing', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  await render('<axion-input></axion-input>');
  expect(warn).toHaveBeenCalledWith(
    expect.stringContaining('set a label'),
    expect.anything(),
  );
  warn.mockRestore();
});

test('Enter does not submit while an IME is composing or when the page cancels it', async () => {
  await render('<form><axion-input label="Name"></axion-input></form>');
  const host = document.querySelector('axion-input')!;
  const onSubmit = vi.fn((event: Event) => event.preventDefault());
  document.querySelector('form')!.addEventListener('submit', onSubmit);
  const field = host.shadowRoot!.querySelector('input')!;
  const enter = (init: KeyboardEventInit) =>
    field.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
        composed: true,
        cancelable: true,
        ...init,
      }),
    );

  enter({ isComposing: true });
  host.addEventListener('keydown', (event) => event.preventDefault(), {
    once: true,
  });
  enter({});
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(onSubmit).not.toHaveBeenCalled();

  enter({});
  await expect.poll(() => onSubmit.mock.calls.length).toBe(1);
});

test('an error blocks submission until the user changes the value', async () => {
  await render(`<form>
    <axion-input label="Email" name="email" value="taken@example.com" error="This email is taken."></axion-input>
  </form>`);
  const form = document.querySelector('form')!;
  const field = page.getByRole('textbox', { name: 'Email' });
  expect(form.checkValidity()).toBe(false);

  await field.fill('free@example.com');
  expect(form.checkValidity()).toBe(true);

  // the same error, set again for the new value, blocks it again
  document.querySelector('axion-input')!.error = 'This email is taken.';
  await expect.poll(() => form.checkValidity()).toBe(false);
});
