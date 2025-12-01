import { Locator, Page } from '@playwright/test'

export class PickLanguagePage {
  readonly page: Page
  readonly changeLangButton: Locator
  readonly changeToPlLangButton: Locator
  readonly changeToEnGbLangButton: Locator

  constructor(page: Page) {
    this.page = page
    this.changeLangButton = page.getByTestId('picker-button')
    this.changeToPlLangButton = page.getByTestId('pl-lang-button')
    this.changeToEnGbLangButton = page.getByTestId('en-GB-lang-button')
  }

  async switchLanguage(lang: 'pl' | 'en') {
    await this.changeLangButton.click()
    if (lang === 'pl') {
      await this.changeToPlLangButton.click()
    } else {
      await this.changeToEnGbLangButton.click()
    }
    await this.page.waitForLoadState('networkidle')
  }
}
