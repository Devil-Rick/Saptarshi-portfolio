import { test, expect } from '@playwright/test';

test('work filters fit small phones through wide desktops and highlight every row', async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#work');
  for (const width of [320, 375, 390, 480, 640, 768, 820, 1024, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const group = page.getByRole('group', { name: 'Filter projects' });
    const buttons = group.getByRole('button');
    for (let i = 0; i < 6; i++) {
      const button = buttons.nth(i);
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect.poll(async () => {
        const b = await button.boundingBox();
        const indicator = await page.locator('.seg-ind').boundingBox();
        return Math.max(Math.abs(b.x-indicator.x), Math.abs(b.y-indicator.y), Math.abs(b.width-indicator.width));
      }).toBeLessThan(2);
      const bounds = await button.boundingBox();
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
      expect(bounds.height).toBeGreaterThanOrEqual(44);
    }
    expect(await group.evaluate(el => el.scrollWidth <= el.clientWidth)).toBeTruthy();
    if (width === 375 || width === 1440) {
      await buttons.first().click();
      await page.screenshot({ path: `test-results/work-filters-${width}.png` });
    }
  }
});

test('all pages, project filters, modal keyboard navigation and history work', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Saptarshi Dhibar');
  await page.locator('nav').getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page.locator('.cnt')).toHaveText('Showing 11 of 11 projects');
  await page.getByRole('button', { name: 'Personal', exact: false }).click();
  await expect(page.locator('.cnt')).toHaveText('Showing 4 of 11 projects');
  await page.getByRole('button', { name: 'View details: AI-designed portfolio website', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#mtitle')).toHaveText('AI LinkedIn Generator');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'View details: AI-designed portfolio website', exact: true })).toBeFocused();
  for (const name of ['About', 'Experience', 'Contact']) {
    await page.locator('nav').getByRole('link', { name, exact: true }).click();
    await expect(page.locator(`section#${name.toLowerCase()}`)).toBeVisible();
    await expect(page.locator('nav [aria-current="page"]')).toHaveText(name);
  }
  await page.goBack();
  await expect(page.locator('section#experience')).toBeVisible();
  await page.goto('/#unknown');
  await expect(page.locator('section#home')).toBeVisible();
  expect(errors).toEqual([]);
});

test('theme persists, PDF downloads, and LinkedIn points to the supplied profile', async ({ page, request }) => {
  await page.goto('/#contact');
  const before = await page.locator('html').getAttribute('data-pal');
  await page.getByRole('button', { name: 'Switch between dark and light mode' }).click();
  const after = await page.locator('html').getAttribute('data-pal');
  expect(after).not.toBe(before);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-pal', after);
  const download = page.waitForEvent('download');
  await page.locator('#contact .dlb').click();
  expect((await download).suggestedFilename()).toBe('Saptarshi_Dhibar_Resume.pdf');
  const pdf = await request.get('/Saptarshi_Dhibar_Resume.pdf');
  expect(pdf.ok()).toBeTruthy();
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await expect(page.locator('#contact').getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/saptarshi-dhibar-28a182328/');
  await page.locator('#n').fill('   ');
  await page.locator('#e').fill('example@example.com');
  await page.locator('#m').fill('   ');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('status')).toHaveText('Please enter your name and a message.');
});

test('mobile navigation, layout, focus trap, and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.click();
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.locator('nav').getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'View details: Enterprise AI gateway' }).click();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('link', { name: 'Discuss this project' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close details' })).toBeFocused();
  await page.keyboard.press('Escape');
  for (const route of ['home', 'work', 'about', 'experience', 'contact']) {
    await page.goto(`/#${route}`);
    const size = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth }));
    expect(size.scrollWidth).toBeLessThanOrEqual(size.width);
  }
  await expect(page.locator('.cur')).toBeHidden();
  await page.screenshot({ path: 'test-results/mobile-contact.png', fullPage: true });
});

test('desktop cursor and visual captures', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await page.evaluate(() => { localStorage.setItem('pal', 'graphite'); });
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.mouse.move(650, 300);
  await expect(page.locator('.cur')).toHaveClass(/on/);
  await expect(page.locator('.sbar b')).toHaveText(['4+', '110+', '150+', '30%']);
  await page.screenshot({ path: 'test-results/desktop-home.png', fullPage: true, animations: 'disabled' });
  await page.goto('/#work');
  await page.screenshot({ path: 'test-results/desktop-work.png', fullPage: true, animations: 'disabled' });
});
