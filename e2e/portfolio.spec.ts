import { expect, test } from '@playwright/test';

test('work navigation, direct case study, diagram and résumé', async ({ page, request }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore work' }).click();
  await expect(page.locator('#projects .work-item')).toHaveCount(3);
  await page.getByRole('link', { name: 'View case study for BookMyTix' }).click();
  await expect(page).toHaveURL(/work\/bookmytix$/);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'BookMyTix', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: /Express REST API/ }).click();
  await expect(page.getByText('Express validates requests and handles booking operations.')).toBeVisible();
  expect((await request.get('/assets/AyushDwivediCV.pdf')).headers()['content-type']).toContain('pdf');
});

test('command palette, persistent theme, and marquee', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const palette = page.getByRole('dialog', { name: 'Command palette' });
  await expect(palette.getByRole('textbox')).toBeFocused();
  await palette.getByRole('textbox').fill('theme');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Pause motion' }).click();
  await expect(page.getByRole('button', { name: 'Play motion' })).toHaveAttribute('aria-pressed', 'true');
});

test('keyboard certificate preview and focus restoration', async ({ page }) => {
  await page.goto('/#certificates');
  const trigger = page.getByRole('button', { name: /Preview certificate: Legacy Responsive Web Design V8/ });
  await trigger.click();
  await expect(page.getByRole('dialog', { name: 'Certificate preview' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('responsive layouts and screenshots', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Ayush.*Dwivedi/ })).toBeVisible();
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), 'width ' + width).toBeLessThanOrEqual(width);
    if (width === 390 || width === 1440) {
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(image => {
          image.loading = 'eager';
          return image.decode().catch(() => {});
        }));
      });
      await page.screenshot({ path: info.outputPath('portfolio-' + width + '.png'), fullPage: true });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/#projects$/);
  expect(errors).toEqual([]);
});

test('playground calculates a path and runs example workflows', async ({ page }) => {
  await page.goto('/playground');
  await page.getByRole('button', { name: 'Start exploration' }).click();
  await expect(page.getByText(/Settled North Gate/)).toBeVisible();
  await page.getByRole('button', { name: 'Show shortest path' }).click();
  await expect(page.getByText(/Total cost: 12/)).toBeVisible();
  await page.getByRole('button', { name: 'Buyer A' }).click();
  await page.getByRole('button', { name: 'Buyer B' }).click();
  await expect(page.getByText(/Buyer B was declined/)).toBeVisible();
  await page.getByLabel('Flag order for review').check();
  await page.getByRole('button', { name: 'Start order' }).click();
  await page.getByRole('button', { name: 'Run next stage' }).click();
  await page.getByRole('button', { name: 'Run next stage' }).click();
  await expect(page.getByText(/Inventory released/)).toBeVisible();
});

test('contact submission reports mocked success', async ({ page }) => {
  await page.route('https://formspree.io/f/mqeynkke', route => route.fulfill({ status: 200, json: { ok: true } }));
  await page.goto('/#contact');
  await page.getByLabel('Name', { exact: true }).fill('Test Sender');
  await page.getByLabel('Email', { exact: true }).fill('test@example.com');
  await page.getByLabel('Message', { exact: true }).fill('This is a local automated test message.');
  await page.getByRole('button', { name: /Send message/ }).click();
  await expect(page.getByText(/Message sent/)).toBeVisible();
});
