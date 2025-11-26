import { Locator, Page } from '@playwright/test'
import { cylinderDetailsMock } from '@roar/mocks'

type EditInputFields = { name?: string; location?: string; lengthSideA?: string; lengthSideB?: string }

export class CylinderDetails {
  static readonly CYLINDER_DETAILS_URL = '/landlord/cylinders/5b9efc65-a28c-4d6c-97c2-fabec2c40ec9'
  readonly page: Page
  readonly informationHeader: Locator
  readonly editButton: Locator
  readonly saveButton: Locator
  readonly cancelButton: Locator
  readonly unsavedChangesDialog: Locator
  readonly dialogKeepEditing: Locator
  readonly dialogLeavePage: Locator
  readonly inputName: Locator
  readonly inputLocation: Locator
  readonly inputLengthSideA: Locator
  readonly inputLengthSideB: Locator
  readonly cylinderAccesses: Locator

  constructor(page: Page) {
    this.page = page
    this.informationHeader = page.getByRole('heading', { name: 'Information', level: 2 })
    this.editButton = page.getByRole('button', { name: 'Edit' })
    this.saveButton = page.getByRole('button', { name: 'Save' })
    this.cancelButton = page.getByRole('button', { name: 'Cancel' })
    this.unsavedChangesDialog = page.getByRole('dialog', { name: 'Leave this page?' })
    this.dialogKeepEditing = this.unsavedChangesDialog.getByRole('button', { name: 'Keep editing' })
    this.dialogLeavePage = this.unsavedChangesDialog.getByRole('button', { name: 'Leave page' })
    this.inputName = page.getByTestId('cylinder-name-input')
    this.inputLocation = page.getByTestId('cylinder-location-input')
    this.inputLengthSideA = page.getByTestId('cylinder-length-side-a-input')
    this.inputLengthSideB = page.getByTestId('cylinder-length-side-b-input')
    this.cylinderAccesses = this.page.getByText('Accesses', { exact: true })
  }

  async goto() {
    await this.page.goto(CylinderDetails.CYLINDER_DETAILS_URL)
    await this.informationHeader.waitFor({ state: 'visible' })
  }

  async gotoCylinderEdit() {
    await this.goto()
    await this.editButton.click()
  }

  async gotoSubmittedEditForm(inputs: EditInputFields) {
    await this.goto()
    await this.editButton.click()
    await this.fillEditInputs(inputs)
    await this.saveButton.click()
  }

  async gotoUnsavedChangesDialog() {
    await this.gotoCylinderEdit()
    await this.fillEditInputs({ name: 'New cylinder name' })
    await this.cancelButton.click()
  }

  async fillEditInputs(inputs: EditInputFields) {
    for (const [key, value] of Object.entries(inputs)) {
      switch (key) {
        case 'name':
          await this.inputName.fill(value)
          break
        case 'location':
          await this.inputLocation.fill(value)
          break
        case 'lengthSideA':
          await this.inputLengthSideA.fill(value)
          break
        case 'lengthSideB':
          await this.inputLengthSideB.fill(value)
          break
      }
    }
  }

  async mockGetCylinderAPI(json: object = cylinderDetailsMock) {
    await this.page.route('*/**/cylinder/*', async route => {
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
  async mockPatchCylinderAPI(status: number, onRequest?: (data: unknown) => void) {
    await this.page.route('*/**/cylinder/*', async route => {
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
