import { Locator, Page } from '@playwright/test'

export class PropertyDetails {
  static readonly PROPERTY_DETAILS_URL = '/landlord/properties/1c5ef6c3-3a0a-4976-b995-62ad076d6b32'
  readonly page: Page
  readonly addAppUserButton: Locator
  readonly dialog: Locator
  readonly dialogCancel: Locator
  readonly dialogActivate: Locator
  readonly resendEmailButton: Locator

  constructor(page: Page) {
    this.page = page
    this.addAppUserButton = page.getByRole('button', { name: 'Add app user' })
    this.dialog = page.getByRole('dialog')
    this.dialogCancel = this.dialog.getByRole('button', { name: 'Cancel' })
    this.dialogActivate = this.dialog.getByRole('button', { name: 'Activate' })
    this.resendEmailButton = this.page.getByRole('button', { name: 'Resend email' })
  }

  async goto() {
    await this.page.goto(PropertyDetails.PROPERTY_DETAILS_URL)
  }

  async openAddAppUserDialog() {
    await this.goto()
    await this.addAppUserButton.click()
    await this.dialog.waitFor({ state: 'visible' })
  }
}
