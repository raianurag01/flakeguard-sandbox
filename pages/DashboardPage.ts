import { Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly userEmailBadge: Locator;
  readonly metricsGrid: Locator;
  readonly metricOrders: Locator;
  readonly metricRevenue: Locator;
  readonly metricConversion: Locator;
  readonly navSettingsLink: Locator;
  readonly logoutActionBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByTestId('welcome-heading');
    this.userEmailBadge = page.getByTestId('user-email-badge');
    this.metricsGrid = page.getByTestId('metrics-grid');
    this.metricOrders = page.getByTestId('metric-orders');
    this.metricRevenue = page.getByTestId('metric-revenue');
    this.metricConversion = page.getByTestId('metric-conversion');
    this.navSettingsLink = page.getByRole('link', { name: 'Settings' });
    this.logoutActionBtn = page.getByTestId('logout-action-btn');
  }

  async goto(query = '') {
    await this.page.goto(`/dashboard${query}`);
  }

  async openSettings() {
    await this.navSettingsLink.click();
  }

  async logout() {
    await this.logoutActionBtn.click();
  }
}
