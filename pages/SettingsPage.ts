    await this.page.goto(`/settings${query}`);
  }

  async updateDisplayName(name: string) {
    await this.displayNameInput.fill(name);
    await this.saveByIdBtn.click();
  }

  async saveProfileViaCta() {
    await this.page.getByTestId('save-profile-btn').click();
  }
}
