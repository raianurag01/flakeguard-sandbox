import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { SettingsPage } from '../pages/SettingsPage';
import { CatalogPage } from '../pages/CatalogPage';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('02 - UI Drift (Auto-Healable Selector Failures)', () => {
  test('UD-01: Submit order button testid drifted (submit-order-btn vs submit-order-button)', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.goto();

    await checkoutPage.submitOrder();
    await expect(checkoutPage.orderBanner).toBeVisible();
  });

  test('UD-02: Profile save CTA testid drifted (profile-save-cta vs save-profile-btn)', async ({ page }) => {
    const settingsPage = new SettingsPage(page);
    await settingsPage.goto();

    await settingsPage.saveProfileViaCta();
    await expect(settingsPage.savedToast).toBeVisible();
  });

  test('UD-03: Catalog search input testid drifted (search-input-box vs catalog-search-input)', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    await catalogPage.goto();

    await catalogPage.searchProduct('FlakeGuard');
    await expect(page.getByTestId('catalog-item-1')).toBeVisible();
  });

  test('UD-04: Checkout promo field testid drifted (checkout-promo-field vs promo-code-input)', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.goto();

    await checkoutPage.enterPromoCode('SAVE20');
    await expect(checkoutPage.total).toHaveText('$80.00');
  });

  test('UD-05: Sidebar settings link testid drifted (nav-settings-link vs sidebar-settings-link)', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto();

    await dashboardPage.openSettings();
    await expect(page).toHaveURL(/\/settings/);
  });

  test('UD-06: Logout action button testid drifted (logout-action-btn vs user-logout-button)', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto();

    await dashboardPage.logout();
    await expect(page).toHaveURL(/\/login/);
  });
});
