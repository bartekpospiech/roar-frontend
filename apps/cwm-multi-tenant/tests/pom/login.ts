import test, { expect, Locator, Page } from '@playwright/test'

export class LoginPage {
  static readonly PAGE_URL = '/landlord/'
  readonly page: Page

  readonly loginFields: Locator[]

  readonly continueButton: Locator

  readonly errorPopUp: Locator
  readonly unexpectedApplicationError: Locator

  constructor(page: Page) {
    this.page = page

    this.loginFields = Array.from({ length: 6 }, (_, i) => page.getByTestId(`pin-input-${i}`))

    this.continueButton = page.getByRole('button', { name: 'Continue' })

    this.errorPopUp = page.getByTestId('chakra-toaster').locator('[data-part="description"]')
    this.unexpectedApplicationError = page.getByRole('heading').getByText('Unexpected Application Error')
  }

  async goto() {
    await this.page.goto(LoginPage.PAGE_URL)
  }

  async fillPinFields(pin: string) {
    await test.step('Fill pin form', async () => {
      for (let i = 0; i < this.loginFields.length; i++) {
        await test.step(`Fill pin field ${pin.charAt(i)}`, async () => {
          await expect(async () => {
            await this.loginFields[i].fill(pin.charAt(i))
            await expect(this.loginFields[i]).toHaveValue(pin.charAt(i), { timeout: 500 })
          }).toPass()
        })
      }
    })
  }

  async performLogin(pin?: string) {
    await this.goto()
    await this.fillPinFields(pin ?? '123456')
    await this.continueButton.click()
  }
}
