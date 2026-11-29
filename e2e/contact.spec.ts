import { expect, test } from './fixtures';

interface GrecaptchaStub {
  ready: (callback: () => void) => void;
  execute: () => Promise<string>;
  render: () => number;
}

declare global {
  interface Window {
    grecaptcha?: GrecaptchaStub;
    __recaptchaReady?: boolean;
  }
}

test.describe('contact form', () => {
  test.beforeEach(async ({ page }) => {
    // Deterministic reCAPTCHA: the fixture aborts Google's script, so this stub stays.
    await page.addInitScript(() => {
      window.grecaptcha = {
        ready: callback => {
          window.__recaptchaReady = true;
          callback();
        },
        execute: () => Promise.resolve('e2e-captcha-token'),
        render: () => 0,
      };
    });

    await page.goto('/');
  });

  test('renders an accessible contact form', async ({ page }) => {
    const form = page.getByRole('form', { name: /contact form/i });

    await expect(form).toBeVisible();
    await expect(page.getByLabel(/full name/i)).toBeVisible();
    await expect(page.getByRole('textbox', { name: /email/i })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /message/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /send message/i })).toBeVisible();
  });

  test('surfaces inline validation errors on empty submit', async ({ page }) => {
    // The reCAPTCHA script lazy-loads once the contact section scrolls into view.
    await page.getByRole('form', { name: /contact form/i }).scrollIntoViewIfNeeded();

    await page.getByRole('button', { name: /send message/i }).click();

    await expect(page.getByText('Full name is required', { exact: true })).toBeVisible();
    await expect(page.getByText('Email is required', { exact: true })).toBeVisible();
    await expect(page.getByText('Message is required', { exact: true })).toBeVisible();
  });
});
