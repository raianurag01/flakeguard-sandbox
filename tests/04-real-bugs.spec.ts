import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('04 - Real Product Bugs (REAL_BUG)', () => {
  test('RB-01: Wrong discount math calculation (expected $80.00, received $100.00)', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.goto('?bug=discount');

    await checkoutPage.applyCoupon('SAVE20');
    await expect(checkoutPage.total).toHaveText('$80.00');
  });

  test('RB-02: Broken confirmation banner text after checkout', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.goto('?bug=banner');

    await checkoutPage.placeOrderByIdBtn.click();
    await expect(checkoutPage.orderBanner).toContainText('Order Confirmed');
  });

  test('RB-03: Unauthorized access to settings does not redirect to login', async ({ page, context }) => {
    await context.clearCookies();
    await page.goto('/settings?unauth=1');

    await expect(page).toHaveURL(/\/login/);
  });

  test('RB-04: Missing validation error on empty login form submit', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('?bug=validation');

    await loginPage.loginSubmitBtn.click();
    await expect(loginPage.loginError).toBeVisible();
  });
});
