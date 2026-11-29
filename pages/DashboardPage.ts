  async goto(query = '') {
    await this.page.goto(`/dashboard${query}`);
  }

  async openSettings() {
    await this.navSettingsLink.click();
  }

  async logout() {
    await this.page.getByTestId('user-logout-button').click();
  }
}
