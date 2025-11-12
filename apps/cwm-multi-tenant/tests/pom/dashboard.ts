import { Locator, Page } from '@playwright/test'

export class DashboardPage {
  static readonly PAGE_URL = '/landlord/dashboard'
  readonly page: Page
  readonly userProfile: Locator
  readonly logoutButton: Locator
  readonly homePageButton: Locator

  constructor(page: Page) {
    this.page = page
    this.homePageButton = page.getByText('Home Page')
    this.userProfile = page.getByRole('button', { name: 'User Profile' })
    this.logoutButton = page.getByRole('button', { name: 'Log Out' })
  }

  async goto() {
    await this.page.goto(DashboardPage.PAGE_URL)
  }
}
