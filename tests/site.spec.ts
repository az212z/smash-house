import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/index.html');
});

test('has RTL Arabic document and title', async ({ page }) => {
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page).toHaveTitle(/سماش هاوس/);
});

test('hero renders with single h1 and CTAs', async ({ page }) => {
  const h1 = page.locator('h1');
  await expect(h1).toHaveCount(1);
  await expect(page.locator('.hero__img')).toBeVisible();
  await expect(page.getByRole('link', { name: /اطلب الآن/ }).first()).toBeVisible();
});

test('all images are local and have alt + dimensions', async ({ page }) => {
  // exclude the lightbox image which is populated only on demand
  const imgs = page.locator('img:not(#lbImg)');
  const n = await imgs.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    const img = imgs.nth(i);
    const src = await img.getAttribute('src');
    expect(src).toMatch(/^assets\/img\//);
    expect((await img.getAttribute('alt') || '').length).toBeGreaterThan(0);
    expect(await img.getAttribute('width')).toBeTruthy();
    expect(await img.getAttribute('height')).toBeTruthy();
  }
});

test('no em-dash in visible text', async ({ page }) => {
  const body = await page.locator('body').innerText();
  expect(body).not.toContain('—');
});

test('JSON-LD Restaurant with rating 4.5 / 102', async ({ page }) => {
  const ld = await page.locator('script[type="application/ld+json"]').innerText();
  const data = JSON.parse(ld);
  expect(data['@type']).toBe('Restaurant');
  expect(data.aggregateRating.ratingValue).toBe('4.5');
  expect(data.aggregateRating.reviewCount).toBe('102');
  expect(data.servesCuisine).toBe('Burger');
});

test('order form validates and builds wa.me link', async ({ page, context }) => {
  await page.locator('#orderForm button[type="submit"]').click();
  await expect(page.locator('.field--invalid')).toHaveCount(2);

  await page.fill('#name', 'أحمد');
  await page.fill('#phone', '0560639600');

  const popupPromise = context.waitForEvent('page');
  await page.locator('#orderForm button[type="submit"]').click();
  const popup = await popupPromise;
  // wa.me may redirect to api.whatsapp.com on some clients; assert the number + prefilled text are present
  expect(popup.url()).toContain('966560639600');
  const decoded = decodeURIComponent(popup.url()).replace(/\+/g, ' ');
  expect(decoded).toContain('سماش هاوس');
  expect(decoded).toContain('أحمد');
  await expect(page.locator('#toast')).toHaveClass(/show/);
});

test('lightbox opens from gallery', async ({ page }) => {
  await page.locator('.gallery__item').first().click();
  await expect(page.locator('#lightbox')).toHaveClass(/open/);
  await page.locator('#lbClose').click();
  await expect(page.locator('#lightbox')).not.toHaveClass(/open/);
});

test('mobile menu opens full-screen with visible close', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#burger').click();
  await expect(page.locator('#mobileMenu')).toHaveClass(/open/);
  await expect(page.locator('#menuClose')).toBeVisible();
  await page.locator('#menuClose').click();
  await expect(page.locator('#mobileMenu')).not.toHaveClass(/open/);
});

test('no horizontal overflow', async ({ page }) => {
  for (const w of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width: w, height: 900 });
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow, `overflow at ${w}px`).toBeFalsy();
  }
});

test('floating FABs present', async ({ page }) => {
  await expect(page.locator('.fab--wa')).toHaveAttribute('href', /wa\.me\/966560639600/);
  await expect(page.locator('.fab--call')).toHaveAttribute('href', /tel:\+966560639600/);
  await expect(page.locator('.fab--map')).toBeVisible();
});
