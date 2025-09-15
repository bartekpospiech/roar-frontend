import { Locator, Page } from '@playwright/test'

export class ReportKey {
  static readonly KEY_DETAILS_URL = '/landlord/keys/1b1b5144-d22f-480a-ac9e-7b6da31ec25a'
  readonly page: Page
  readonly button: Locator
  readonly brokenOption: Locator
  readonly dialog: Locator
  readonly dialogReportButton: Locator
  readonly dialogCancelButton: Locator
  readonly keyDetailsHeading: Locator

  constructor(page: Page) {
    this.page = page
    this.button = page.getByRole('button', { name: 'Report Key' })
    this.brokenOption = page.getByRole('menuitem', { name: 'Broken' })
    this.dialog = page.getByRole('dialog')
    this.dialogReportButton = this.dialog.getByRole('button', { name: 'Report' })
    this.dialogCancelButton = this.dialog.getByRole('button', { name: 'Cancel' })
    this.keyDetailsHeading = this.page.getByRole('heading', { name: 'Key Details' })
  }

  async goto() {
    await this.page.goto(ReportKey.KEY_DETAILS_URL)
  }
}
