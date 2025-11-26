import { test as base, expect } from '@playwright/test'
import {
  basicInfoMock,
  cookieAuthenticated,
  keyDetailsFactory,
  notificationMock,
  systemSessionFactory,
  systemSessionMock,
} from '@roar/mocks'

import { KeyDetails } from './pom/index.js'

const test = base.extend<{ keyDetails: KeyDetails }>({
  keyDetails: async ({ page }, use) => {
    use(new KeyDetails(page))
  },
})

test.beforeEach(async ({ context, keyDetails }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await keyDetails.mockGetKeyAPI()
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test.describe('Correct permissions for Key details', () => {
  test("'Edit' button not visible when KEY permission is set to VIEW", async ({ keyDetails, page }) => {
    await page.route('*/**/session', async route => route.fulfill({ json: systemSessionFactory.key('VIEW').build() }))
    await keyDetails.goto()
    await expect(keyDetails.editButton).not.toBeVisible()
  })
  test("'Edit' button visible when KEY permission is set to FULL", async ({ keyDetails, page }) => {
    await page.route('*/**/session', async route => route.fulfill({ json: systemSessionFactory.key('FULL').build() }))
    await keyDetails.goto()
    await expect(keyDetails.editButton).toBeVisible()
  })
  test('"Edit" button is disabled when key is handed out ot property managed by tenant', async ({ keyDetails }) => {
    await keyDetails.mockGetKeyAPI(keyDetailsFactory.dynamic().managedByTenant().build())
    await keyDetails.goto()
    await expect(keyDetails.editButton).toBeDisabled()
  })
  test('"Edit" button is active when key is handed out ot property managed by landlord', async ({ keyDetails }) => {
    await keyDetails.mockGetKeyAPI(keyDetailsFactory.dynamic().managedByAdmin().build())
    await keyDetails.goto()
    await expect(keyDetails.editButton).not.toBeDisabled()
  })
})

test.describe('Edit functionality', () => {
  test('edit mode is visible', async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    await expect(keyDetails.keyEditNameInput).toBeVisible()
  })
  test('Original values are pre-filled in input field', async ({ keyDetails }) => {
    const NAME = 'name'
    await keyDetails.mockGetKeyAPI(keyDetailsFactory.dynamic().name(NAME).build())
    await keyDetails.gotoKeyEdit()
    await expect(keyDetails.keyEditNameInput).toHaveValue(NAME)
  })
  test("'Save' button is disabled with tooltip when no changes", async ({ keyDetails }) => {
    await keyDetails.mockGetKeyAPI(keyDetailsFactory.dynamic().build())
    await keyDetails.gotoKeyEdit()
    await expect(keyDetails.saveButton).toBeDisabled()
    await expect(keyDetails.editCancelButton).toBeVisible()
    await keyDetails.saveButton.hover()
    const tooltip = keyDetails.page.getByRole('tooltip')
    await tooltip.waitFor({ state: 'visible', timeout: 5000 })
    await expect(tooltip).toHaveText('No changes to be saved')
  })
  test("Clicking 'Save' shows the confirmation toast", async ({ keyDetails }) => {
    await keyDetails.mockPatchKeyAPI(204)
    await keyDetails.gotoKeyEdit()
    keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.saveButton.click()
    const toast = keyDetails.page.getByRole('status')
    await expect(toast).toBeVisible()
    await expect(toast).toHaveText('Key details have been saved')
  })
})
test.describe('Changing the state of the form', () => {
  test('Filling the name with the same value makes save button disabled', async ({ keyDetails }) => {
    const NAME = 'name'
    await keyDetails.mockGetKeyAPI(keyDetailsFactory.dynamic().name(NAME).build())
    await keyDetails.gotoKeyEdit()
    await expect(keyDetails.saveButton).toBeDisabled()
    keyDetails.keyEditNameInput.fill('New name')
    await expect(keyDetails.saveButton).not.toBeDisabled()
    keyDetails.keyEditNameInput.fill(NAME)
    await expect(keyDetails.saveButton).toBeDisabled()
    await keyDetails.saveButton.hover()
    const tooltip = keyDetails.page.getByRole('tooltip')
    await tooltip.waitFor({ state: 'visible', timeout: 5000 })
    await expect(tooltip).toHaveText('No changes to be saved')
  })
  test('Empty name field shows warning', async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    keyDetails.keyEditNameInput.fill('')
    await keyDetails.saveButton.click()
    await expect(keyDetails.page.getByText('Key name cannot be empty')).toBeVisible()
  })
  test('When name exceeds 101 characters the error message is visible', async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    const name = Array.from({ length: 101 }).fill('a').join('')
    keyDetails.keyEditNameInput.fill(name)
    await keyDetails.saveButton.click()
    await expect(keyDetails.page.getByText('Length cannot exceed 100 characters')).toBeVisible()
  })
})
test.describe('Unsaved changes dialog', () => {
  const testUnsavedChangesDialogVisible = async (keyDetails: KeyDetails) => {
    await expect(keyDetails.unsavedChangesDialog).toBeVisible()
    await expect(keyDetails.unsavedChangesDialog.getByRole('heading')).toHaveText('Leave this page?')
    await expect(keyDetails.unsavedChangesDialog.getByRole('paragraph')).toHaveText('Changes made will not be saved.')
    await expect(keyDetails.dialogKeepEditing).toBeVisible()
    await expect(keyDetails.dialogLeavePage).toBeVisible()

    await keyDetails.page.mouse.click(0, 0)
    await expect(keyDetails.unsavedChangesDialog).not.toBeVisible()
  }

  test("clicking 'Cancel' on modified form results in a warning dialog", async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    await keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.editCancelButton.click()
    await testUnsavedChangesDialogVisible(keyDetails)
  })

  test('Navigating away from modified form results in a warning dialog', async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    await keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.keyAccesses.click()
    await testUnsavedChangesDialogVisible(keyDetails)
  })

  test("Clicking 'Keep editing' closes the dialog without leaving the edit view", async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    await keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.editCancelButton.click()
    await expect(keyDetails.keyEditNameInput).toBeVisible()

    await keyDetails.unsavedChangesDialog.waitFor({ state: 'visible' })
    await keyDetails.dialogKeepEditing.click()

    await expect(keyDetails.unsavedChangesDialog).not.toBeVisible()
    await expect(keyDetails.keyEditNameInput).toBeVisible()
  })

  test("Clicking 'Leave page' navigates away from the edit view", async ({ keyDetails }) => {
    await keyDetails.gotoKeyEdit()
    await keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.editCancelButton.click()
    await expect(keyDetails.keyEditNameInput).toBeVisible()

    await keyDetails.unsavedChangesDialog.waitFor({ state: 'visible' })
    await keyDetails.dialogLeavePage.click()

    await expect(keyDetails.unsavedChangesDialog).not.toBeVisible()
    await expect(keyDetails.keyEditNameInput).not.toBeVisible()
  })
})
test.describe('Correct toast error message on API error response', () => {
  test('when ETag is outdated', async ({ keyDetails }) => {
    await keyDetails.mockPatchKeyAPI(412)

    await keyDetails.gotoKeyEdit()
    await keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.saveButton.click()
    await expect(
      keyDetails.page.getByText('The resource you are trying to edit has been modified by another user.')
    ).toBeVisible()
  })
  test('when server responds with unknown error', async ({ keyDetails }) => {
    await keyDetails.mockPatchKeyAPI(500)

    await keyDetails.gotoKeyEdit()
    await keyDetails.keyEditNameInput.fill('New name')
    await keyDetails.saveButton.click()
    await expect(keyDetails.page.getByText('An error occurred. Please try again.')).toBeVisible()
  })
})
