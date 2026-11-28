import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CatalogPage } from '../pages/CatalogPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { SettingsPage } from '../pages/SettingsPage';

test.describe('01 - Happy Path Baseline', () => {
  test('HP-01: Valid login redirects to dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('demo@flakeguard.io', 'Password123!');

    await expect(page).toHaveURL(/\/dashboard/);
    const dashboardPage = new DashboardPage(page);
    await expect(dashboardPage.welcomeHeading).toContainText('Welcome back');
    await expect(dashboardPage.userEmailBadge).toHaveText('demo@flakeguard.io');
  });

  test('HP-02: Dashboard metrics load completely', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto();

    await expect(dashboardPage.metricsGrid).toBeVisible();
    await expect(dashboardPage.metricOrders).toHaveText('42');
    await expect(dashboardPage.metricRevenue).toHaveText('$12,480');
    await expect(dashboardPage.metricConversion).toHaveText('4.8%');
  });

  test('HP-03: Add-to-cart increments cart badge', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    await catalogPage.goto();

    await expect(catalogPage.cartCount).toHaveText('0');
    await catalogPage.addProductToCart(1);
    await expect(catalogPage.cartCount).toHaveText('1');
  });

  test('HP-04: Coupon code SAVE20 calculates 20% discount', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.goto();

    await expect(checkoutPage.subtotal).toHaveText('$100.00');
    await checkoutPage.applyCoupon('SAVE20');
    await expect(checkoutPage.discount).toHaveText('-$20.00');
    await expect(checkoutPage.total).toHaveText('$80.00');
  });

  test('HP-05: Profile update saves display name and shows confirmation', async ({ page }) => {
    const settingsPage = new SettingsPage(page);
    await settingsPage.goto();

    await settingsPage.updateDisplayName('Anurag QA Lead');
    await expect(settingsPage.savedToast).toBeVisible();
    await expect(settingsPage.savedToast).toContainText('Profile updated successfully');
  });

  test('HP-06: Order history renders past orders from API', async ({ page }) => {
    await page.goto('/orders');

    await expect(page.getByTestId('orders-table')).toBeVisible();
    await expect(page.getByTestId('order-row-ORD-1001')).toContainText('FlakeGuard Pro License');
    await expect(page.getByTestId('order-row-ORD-1002')).toContainText('Auto-Heal PR Engine');
    await expect(page.getByTestId('order-row-ORD-1003')).toContainText('CI Runner Pack');
  });
});
