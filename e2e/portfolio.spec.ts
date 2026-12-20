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
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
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
  test.setTimeout(90_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Ayush.*Dwivedi/ })).toBeVisible();
  const hero = page.getByRole('region', { name: /Ayush.*Dwivedi/ });
  const portrait = hero.getByRole('img', { name: /Ayush Dwivedi.*arms crossed/ });
  for (const theme of ['dark', 'light']) {
    for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await portrait.evaluate(async (img: HTMLImageElement) => img.decode());
      expect(await page.evaluate(() => document.documentElement.scrollWidth), theme + ' at width ' + width).toBeLessThanOrEqual(width);
      await expect(portrait).toHaveCSS('filter', 'none');
      await expect(hero.getByRole('link', { name: 'View résumé' })).toHaveAttribute('href', '/assets/AyushDwivediCV.pdf');
      await expect(hero.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', /^https:\/\/github\.com\//);
      await expect(hero.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\//);
      await page.evaluate(() => document.fonts.ready);
      await hero.screenshot({ path: info.outputPath('hero-' + theme + '-' + width + '.png') });
    }
    if (theme === 'dark') await page.getByRole('button', { name: /switch to light theme/i }).click();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/#projects$/);
  expect(errors).toEqual([]);
});

test('hero rotates roles and limits parallax to motion-enabled desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const stage = page.locator('.hero-portrait');
  await stage.hover({ position: { x: 40, y: 40 } });
  await expect.poll(() => stage.evaluate(el => el.style.getPropertyValue('--portrait-x'))).not.toBe('');
  await expect(page.locator('.rotating-role')).toHaveText('Cloud Computing Enthusiast', { timeout: 6_000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.hero-portrait-subject')).toHaveCSS('translate', 'none');
});

test('featured projects expose verified actions and their screenshots load', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#projects .work-item');
  for (const card of await cards.all()) {
    await expect(card.getByRole('link', { name: /Live Demo/ })).toHaveAttribute('href', /^https:\/\//);
    await expect(card.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', /^https:\/\/github\.com\//);
    for (const image of await card.getByRole('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img: HTMLImageElement) => img.decode());
    }
  }
  for (const repository of ['GigaAgent', 'LocalFood AI']) {
    await expect(page.getByRole('link', { name: new RegExp(repository + ' on GitHub') })).toBeVisible();
  }
  await page.getByRole('link', { name: /View case study for Talko/ }).click();
  await expect(page.getByRole('heading', { name: 'Talko Chat', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Express domain services' }).click();
  await expect(page.locator('#architecture-detail')).toContainText('Express validates requests');
  for (const image of await page.locator('.project-browser img').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img: HTMLImageElement) => img.decode());
  }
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
