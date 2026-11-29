import { Locator, Page } from '@playwright/test';

export class SettingsPage {
  readonly page: Page;
  readonly displayNameInput: Locator;
  readonly notificationsCheckbox: Locator;
  readonly saveByIdBtn: Locator;
  readonly profileSaveCta: Locator;
  readonly savedToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.displayNameInput = page.getByTestId('display-name-input');
    this.notificationsCheckbox = page.getByTestId('notifications-checkbox');
    this.saveByIdBtn = page.locator('#save-profile');
    this.profileSaveCta = page.getByRole('button', { name: 'Save Profile' });
    this.savedToast = page.getByTestId('settings-saved-toast');
  }

  async goto(query = '') {
    await this.page.goto(`/settings${query}`);
  }

  async updateDisplayName(name: string) {
    await this.displayNameInput.fill(name);
    await this.saveByIdBtn.click();
  }

  async saveProfileViaCta() {
    await this.profileSaveCta.click();
  }
}
