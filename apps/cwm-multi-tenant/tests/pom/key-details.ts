import { Locator, Page } from '@playwright/test'
import { keyDetailsMock } from '@roar/mocks'

export class KeyDetails {
  static readonly KEY_DETAILS_URL = '/landlord/keys/1b1b5144-d22f-480a-ac9e-7b6da31ec25a'
  readonly page: Page
  readonly button: Locator
  readonly brokenOption: Locator
  readonly dialog: Locator
  readonly dialogReportButton: Locator
  readonly dialogCancelButton: Locator
  readonly keyDetailsHeading: Locator
  readonly unsavedChangesDialog: Locator
  readonly editButton: Locator
  readonly saveButton: Locator
  readonly editCancelButton: Locator
  readonly keyEditNameField: Locator
  readonly keyEditNameInput: Locator
  readonly dialogKeepEditing: Locator
  readonly dialogLeavePage: Locator
  readonly keyAccesses: Locator
  readonly informationHeader: Locator

  constructor(page: Page) {
    this.page = page
    this.button = page.getByRole('button', { name: 'Report Key' })
    this.informationHeader = page.getByRole('heading', { name: 'Information', level: 2 })
    this.brokenOption = page.getByRole('menuitem', { name: 'Broken' })
    this.dialog = page.getByRole('dialog')
    this.dialogReportButton = this.dialog.getByRole('button', { name: 'Report' })
    this.dialogCancelButton = this.dialog.getByRole('button', { name: 'Cancel' })
    this.unsavedChangesDialog = page.getByRole('dialog', { name: 'Leave this page?' })
    this.dialogKeepEditing = this.unsavedChangesDialog.getByRole('button', { name: 'Keep editing' })
    this.dialogLeavePage = this.unsavedChangesDialog.getByRole('button', { name: 'Leave page' })
    this.keyDetailsHeading = this.page.getByRole('heading', { level: 1 })
    this.editButton = this.page.getByTestId('edit-key-button')
    this.saveButton = this.page.getByTestId('save-key-button')
    this.editCancelButton = this.page.getByRole('button', { name: 'Cancel' })
    this.keyEditNameField = this.page.getByTestId('key-edit-name-field')
    this.keyEditNameInput = this.page.getByTestId('key-edit-name-input')
    this.keyAccesses = this.page.getByText('Accesses', { exact: true })
  }

  async goto() {
    await this.page.goto(KeyDetails.KEY_DETAILS_URL)
    await this.informationHeader.waitFor()
  }

  async gotoKeyEdit() {
    await this.goto()
    await this.editButton.click()
  }

  async mockGetKeyAPI(json: object = keyDetailsMock) {
    await this.page.route('*/**/key/*', async route => {
      if (route.request().method() === 'GET') {
        await route.fulfill({
          json,
          headers: { etag: '0', 'access-control-expose-headers': 'etag' },
        })
      } else {
        await route.fallback()
      }
    })
  }
  async mockPatchKeyAPI(status: number, onRequest?: (data: unknown) => void) {
    await this.page.route('*/**/key/*', async route => {
      const request = route.request()
      if (request.method() === 'PATCH') {
        const data = await request.postDataJSON()
        onRequest?.(data)
        await route.fulfill({ status })
      } else {
        await route.fallback()
      }
    })
  }
}
