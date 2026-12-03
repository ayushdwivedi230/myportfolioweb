import { expect, test } from '@playwright/test';

test('navigation, project case study and resume work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Explore projects/i }).click();
  await expect(page.locator('#projects .project-card')).toHaveCount(4);
  await page.getByRole('button', { name: 'View case study' }).first().click();
  await expect(page.getByRole('dialog', { name: /BookMyTix/ })).toBeVisible();
  await page.getByRole('button', { name: 'Close case study' }).click();
  await expect(page.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/assets/AyushDwivediCV.pdf');
  await expect(page.getByRole('link', { name: 'Resume' })).toBeVisible();
});

test('theme toggle and marquee pause control respond to keyboard and pointer', async ({ page }) => {
  await page.goto('/');
  const theme = page.getByRole('button', { name: 'Switch to light theme' });
  await theme.click();
  await expect(page.locator('html')).toHaveClass(/light/);
  const pause = page.getByRole('button', { name: 'Pause motion' });
  await pause.click();
  await expect(page.getByRole('button', { name: 'Play motion' })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.tech-marquee').focus();
  await expect(page.locator('.tech-marquee')).toBeFocused();
});

test('certificate previews are keyboard-dismissible dialogs', async ({ page }) => {
  await page.goto('/#certificates');
  await page.getByRole('button', { name: /Preview certificate: Legacy Responsive Web Design V8/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Certificate preview' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

test('mobile navigation works and layout has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('contact form reports mocked success without contacting a recipient', async ({ page }) => {
  await page.route('https://formspree.io/f/mqeynkke', async (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await page.goto('/#contact');
  await page.getByLabel('Name').fill('Test Sender');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Message').fill('This is a local automated test message.');
  await page.getByRole('button', { name: /Send message/ }).click();
  await expect(page.getByRole('status')).toContainText('Message sent');
});
