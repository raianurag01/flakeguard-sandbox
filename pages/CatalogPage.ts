import { Locator, Page } from '@playwright/test';

export class CatalogPage {
  readonly page: Page;
  readonly searchInputBox: Locator;
  readonly cartCount: Locator;
  readonly catalogList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInputBox = page.getByRole('textbox', { name: 'Search products...' });
    this.cartCount = page.getByTestId('cart-count');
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
