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
