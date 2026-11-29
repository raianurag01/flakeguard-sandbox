  async goto(query = '') {
    await this.page.goto(`/dashboard${query}`);
  }

  async openSettings() {
    await this.navSettingsLink.click();
  }

  async logout() {
    await this.page.getByRole('button', { name: 'Log out' }).click();
  }
}
