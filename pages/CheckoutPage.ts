    await this.applyCouponBtn.click();
  }

  async enterPromoCode(code: string) {
    await this.promoField.fill(code);
    await this.applyCouponBtn.click();
  }

  async submitOrder() {
    await this.page.getByTestId('submit-order-button').click();
  }
}
