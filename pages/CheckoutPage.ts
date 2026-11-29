    await this.page.goto(`/checkout${query}`);
  }

  async applyCoupon(code: string) {
    await this.couponCodeInput.fill(code);
    await this.applyCouponBtn.click();
  }

  async enterPromoCode(code: string) {
    await this.page.getByTestId('promo-code-input').fill(code);
    await this.applyCouponBtn.click();
  }

  async submitOrder() {
    await this.submitOrderBtn.click();
  }
}
