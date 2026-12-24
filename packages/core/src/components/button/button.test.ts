import { expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from '../../render';

test('its text is the accessible name', async () => {
  await render('<axion-button>Save</axion-button>');
  await expect
    .element(page.getByRole('button', { name: 'Save' }))
    .toBeVisible();
});

test('Enter and Space activate it', async () => {
  await render('<axion-button>Save</axion-button>');
  const host = document.querySelector('axion-button')!;
  const onClick = vi.fn();
  host.addEventListener('click', onClick);
  await userEvent.tab();
  expect(host.shadowRoot!.activeElement).toBe(
    host.shadowRoot!.querySelector('button'),
  );
  await userEvent.keyboard('{Enter}');
  await userEvent.keyboard(' ');
  expect(onClick).toHaveBeenCalledTimes(2);
});

test('disabled: exposed as disabled and skipped by Tab', async () => {
  await render(
    '<axion-button disabled>Save</axion-button><button>After</button>',
  );
  await expect
    .element(page.getByRole('button', { name: 'Save' }))
    .toBeDisabled();
  await userEvent.tab();
  await expect
    .element(page.getByRole('button', { name: 'After' }))
    .toHaveFocus();
});

test('submit and reset act on the form', async () => {
  await render(`<form>
    <input name="q" value="first">
    <axion-button type="submit">Send</axion-button>
    <axion-button type="reset">Reset</axion-button>
  </form>`);
  const form = document.querySelector('form')!;
  const onSubmit = vi.fn((event: Event) => event.preventDefault());
  form.addEventListener('submit', onSubmit);
  form.querySelector('input')!.value = 'changed';

  await page.getByRole('button', { name: 'Send' }).click();
  expect(onSubmit).toHaveBeenCalledOnce();
  await page.getByRole('button', { name: 'Reset' }).click();
  expect(form.querySelector('input')!.value).toBe('first');
});

test('a disabled fieldset disables it', async () => {
  await render(
    '<fieldset disabled><axion-button>Save</axion-button></fieldset>',
  );
  await expect
    .element(page.getByRole('button', { name: 'Save' }))
    .toBeDisabled();
});

test('warns when it has no text', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  await render('<axion-button></axion-button>');
  expect(warn).toHaveBeenCalledWith(
    expect.stringContaining('give it a text'),
    expect.anything(),
  );
  warn.mockRestore();
});
