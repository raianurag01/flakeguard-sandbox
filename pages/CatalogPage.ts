    this.cartCount = page.getByRole('button', { name: 'Add to Cart' });
    this.catalogList = page.getByTestId('catalog-list');
  }

  async goto(query = '') {
    await this.page.goto(`/catalog${query}`);
  }

  async searchProduct(term: string) {
    await this.searchInputBox.fill(term);
  }

  async addProductToCart(productId: number) {
    await this.page.getByTestId(`add-to-cart-${productId}`).click();
  }
}
