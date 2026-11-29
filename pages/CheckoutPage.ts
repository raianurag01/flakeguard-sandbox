import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly subtotal: Locator;
  readonly discount: Locator;
  readonly total: Locator;
  readonly couponCodeInput: Locator;
  readonly promoField: Locator;
  readonly applyCouponBtn: Locator;
  readonly submitOrderBtn: Locator;
  readonly placeOrderByIdBtn: Locator;
  readonly orderBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.subtotal = page.getByTestId('checkout-subtotal');
    this.discount = page.getByTestId('checkout-discount');
    this.total = page.getByTestId('checkout-total');
    this.couponCodeInput = page.locator('#coupon-code');
    this.promoField = page.getByTestId('checkout-promo-field');
    this.applyCouponBtn = page.getByTestId('apply-coupon-btn');
    this.submitOrderBtn = page.getByRole('button', { name: 'Place Order' });
    this.placeOrderByIdBtn = page.locator('#submit-order');
    this.orderBanner = page.getByTestId('order-confirmation-banner');
  }

  async goto(query = '') {
    await this.page.goto(`/checkout${query}`);
  }

  async applyCoupon(code: string) {
    await this.couponCodeInput.fill(code);
    await this.applyCouponBtn.click();
  }

  async enterPromoCode(code: string) {
    await this.promoField.fill(code);
    await this.applyCouponBtn.click();
  }

  async submitOrder() {
    await this.submitOrderBtn.click();
  }
}
