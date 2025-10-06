import { Locator, Page } from '@playwright/test'

export class AuthDetails {
  readonly page: Page
  readonly container: Locator
  readonly pinInputFirst: Locator
  readonly pinInputSecond: Locator
  readonly pinInputThird: Locator
  readonly pinInputFourth: Locator
  readonly pinInputFifth: Locator
  readonly pinInputSixth: Locator
  readonly authFormButton: Locator

  constructor(page: Page) {
    this.page = page

    this.container = page.getByTestId('auth-form')
    this.pinInputFirst = this.container.getByTestId('pin-input-0')
    this.pinInputSecond = this.container.getByTestId('pin-input-1')
    this.pinInputThird = this.container.getByTestId('pin-input-2')
    this.pinInputFourth = this.container.getByTestId('pin-input-3')
    this.pinInputFifth = this.container.getByTestId('pin-input-4')
    this.pinInputSixth = this.container.getByTestId('pin-input-5')
    this.authFormButton = this.container.getByRole('button', { name: 'Continue' })
  }

  async goto() {
    await this.page.goto('/')
  }
}
