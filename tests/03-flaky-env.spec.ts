import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { CatalogPage } from '../pages/CatalogPage';

test.describe('03 - Environment & Timing Flakes (ENV_ISSUE / TIMING_FLAKE)', () => {
  test('FE-01: Orders API returns 502 Bad Gateway', async ({ page }) => {
    const [response] = await Promise.all([
      page.waitForResponse((res) => res.url().includes('/api/orders')),
      page.goto('/orders?simulate=502'),
    ]);

    expect(response.status()).toBe(200);
    await expect(page.getByTestId('order-row-ORD-1001')).toBeVisible();
  });

  test('FE-02: Orders API returns 504 Gateway Timeout', async ({ page }) => {
    const [response] = await Promise.all([
      page.waitForResponse((res) => res.url().includes('/api/orders')),
      page.goto('/orders?simulate=504'),
    ]);

    expect(response.status()).toBe(200);
    await expect(page.getByTestId('order-row-ORD-1001')).toBeVisible();
  });

  test('FE-03: Slow async metrics spinner exceeds tight assertion timeout', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto('?slow=3500');

    await expect(dashboardPage.metricsGrid).toBeVisible({ timeout: 1000 });
  });

  test('FE-04: Transient race condition on dynamic catalog list render', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    await catalogPage.goto('?race=true');

    await expect(page.getByTestId('catalog-item-1')).toBeVisible({ timeout: 500 });
  });
});
