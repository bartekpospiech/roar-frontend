import { test as base, expect } from '@playwright/test'
import {
  basicInfoMock,
  cookieAuthenticated,
  cylinderFactory,
  notificationMock,
  systemSessionFactory,
  systemSessionMock,
} from '@roar/mocks'

import { CylinderDetailsPage } from './pom'

const test = base.extend<{ cylinderDetails: CylinderDetailsPage }>({
  cylinderDetails: async ({ page }, use) => {
    use(new CylinderDetailsPage(page))
  },
})

test.beforeEach(async ({ context, cylinderDetails }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await cylinderDetails.mockGetCylinderAPI()
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test.describe('Correct permissions for Cylinder details', () => {
  test("'Edit' button not visible when CYLINDER permission is set to VIEW", async ({ cylinderDetails, page }) => {
    await page.route('*/**/session', async route =>
      route.fulfill({ json: systemSessionFactory.cylinder('VIEW').build() })
    )
    await cylinderDetails.goto()
    await expect(cylinderDetails.editButton).not.toBeVisible()
  })
  test("'Edit' button visible when CYLINDER permission is set to FULL", async ({ cylinderDetails, page }) => {
    await page.route('*/**/session', async route =>
      route.fulfill({ json: systemSessionFactory.cylinder('FULL').build() })
    )
    await cylinderDetails.goto()
    await expect(cylinderDetails.editButton).toBeVisible()
  })
})

test.describe('Edit functionality', () => {
  test('edit mode is visible', async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.inputName).toBeVisible()
    await expect(cylinderDetails.inputLocation).toBeVisible()
    await expect(cylinderDetails.inputLengthSideA).toBeVisible()
  })
  test('Original values are pre-filled in input fields for single cylinder', async ({ cylinderDetails }) => {
    const NAME = 'name'
    const LOCATION = 'location'
    const LENGTH = 'length'

    await cylinderDetails.mockGetCylinderAPI(
      cylinderFactory.single().location(LOCATION).name(NAME).lengthSideA(LENGTH).build()
    )

    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.inputName).toHaveValue(NAME)
    await expect(cylinderDetails.inputLocation).toHaveValue(LOCATION)
    await expect(cylinderDetails.inputLengthSideA).toHaveValue(LENGTH)
  })
  test('Original values are pre-filled in input fields for double cylinder', async ({ cylinderDetails }) => {
    const NAME = 'name'
    const LOCATION = 'location'
    const LENGTH_A = 'length a'
    const LENGTH_B = 'length b'

    await cylinderDetails.mockGetCylinderAPI(
      cylinderFactory.double().location(LOCATION).name(NAME).lengthSideA(LENGTH_A).lengthSideB(LENGTH_B).build()
    )

    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.inputName).toHaveValue(NAME)
    await expect(cylinderDetails.inputLocation).toHaveValue(LOCATION)
    await expect(cylinderDetails.inputLengthSideA).toHaveValue(LENGTH_A)
    await expect(cylinderDetails.inputLengthSideB).toHaveValue(LENGTH_B)
  })
  test("'Save' button is disabled with tooltip when no changes", async ({ cylinderDetails }) => {
    await cylinderDetails.mockGetCylinderAPI(cylinderFactory.single().build())
    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.saveButton).toBeDisabled()
    await cylinderDetails.saveButton.hover()
    const tooltip = cylinderDetails.page.getByRole('tooltip')
    await tooltip.waitFor({ state: 'visible', timeout: 5000 })
    await expect(tooltip).toHaveText('No changes to be saved')
  })
})

test.describe('Changing the state of the form', () => {
  test("When name has been edited 'Save' is active", async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.saveButton).toBeDisabled()
    cylinderDetails.inputName.fill('New name')
    await expect(cylinderDetails.saveButton).not.toBeDisabled()
  })
  test("When location has been edited 'Save' is active", async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.saveButton).toBeDisabled()
    cylinderDetails.inputLocation.fill('New location')
    await expect(cylinderDetails.saveButton).not.toBeDisabled()
  })
  test("When length A has been edited 'Save' is active", async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.saveButton).toBeDisabled()
    cylinderDetails.inputLengthSideA.fill('New length A')
    await expect(cylinderDetails.saveButton).not.toBeDisabled()
  })
  test("When length B for double cylinder has been edited 'Save' is active", async ({ cylinderDetails }) => {
    await cylinderDetails.mockGetCylinderAPI(cylinderFactory.double().build())
    await cylinderDetails.gotoCylinderEdit()
    await expect(cylinderDetails.saveButton).toBeDisabled()
    await cylinderDetails.inputLengthSideB.fill('New length B')
    await expect(cylinderDetails.saveButton).not.toBeDisabled()
  })
})

test.describe('"PATCH" request contains correct fields', () => {
  test('all edited fields are in the request body for single cylinder', async ({ cylinderDetails }) => {
    const TEST_FIELDS = {
      name: 'name',
      location: 'location',
      lengthSideA: 'length a',
    }

    await cylinderDetails.mockPatchCylinderAPI(204, data => expect(data).toMatchObject(TEST_FIELDS))

    await cylinderDetails.gotoCylinderEdit()
    await cylinderDetails.fillEditInputs(TEST_FIELDS)
    await cylinderDetails.saveButton.click()
  })
  test('all edited fields are in the request body for double cylinder', async ({ cylinderDetails }) => {
    const TEST_FIELDS = {
      name: 'name',
      location: 'location',
      lengthSideA: 'length a',
      lengthSideB: 'length b',
    }

    await cylinderDetails.mockGetCylinderAPI(cylinderFactory.double().build())
    await cylinderDetails.mockPatchCylinderAPI(204, data => expect(data).toMatchObject(TEST_FIELDS))

    await cylinderDetails.gotoCylinderEdit()
    await cylinderDetails.fillEditInputs(TEST_FIELDS)
    await cylinderDetails.saveButton.click()
  })
})

test("Clicking 'Save' shows the confirmation toast", async ({ cylinderDetails }) => {
  await cylinderDetails.mockPatchCylinderAPI(204)
  await cylinderDetails.gotoCylinderEdit()
  await cylinderDetails.fillEditInputs({ name: 'New cylinder name' })
  await cylinderDetails.saveButton.click()
  const toast = cylinderDetails.page.getByRole('status')
  await expect(toast).toBeVisible()
  await expect(toast).toHaveText('Cylinder details have been saved')
})

test.describe('Unsaved changes dialog', () => {
  const testUnsavedChangesDialogVisible = async (cylinderDetails: CylinderDetailsPage) => {
    await expect(cylinderDetails.unsavedChangesDialog).toBeVisible()
    await expect(cylinderDetails.unsavedChangesDialog.getByRole('heading')).toHaveText('Leave this page?')
    await expect(cylinderDetails.unsavedChangesDialog.getByRole('paragraph')).toHaveText(
      'Changes made will not be saved.'
    )
    await expect(cylinderDetails.dialogKeepEditing).toBeVisible()
    await expect(cylinderDetails.dialogLeavePage).toBeVisible()

    await cylinderDetails.page.mouse.click(0, 0)
    await expect(cylinderDetails.unsavedChangesDialog).not.toBeVisible()
  }

  test("clicking 'Cancel' on modified form results in a warning dialog", async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    await cylinderDetails.fillEditInputs({ name: 'New cylinder name' })
    await cylinderDetails.cancelButton.click()
    await testUnsavedChangesDialogVisible(cylinderDetails)
  })

  test('Navigating away from modified form results in a warning dialog', async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    await cylinderDetails.fillEditInputs({ name: 'New cylinder name' })
    await cylinderDetails.cylinderAccesses.click()
    await testUnsavedChangesDialogVisible(cylinderDetails)
  })

  test("Clicking 'Keep editing' closes the dialog without leaving the edit view", async ({ cylinderDetails }) => {
    await cylinderDetails.gotoUnsavedChangesDialog()
    await expect(cylinderDetails.inputName).toBeVisible()

    await cylinderDetails.unsavedChangesDialog.waitFor({ state: 'visible' })
    await cylinderDetails.dialogKeepEditing.click()

    await expect(cylinderDetails.unsavedChangesDialog).not.toBeVisible()
    await expect(cylinderDetails.inputName).toBeVisible()
  })

  test("Clicking 'Leave page' navigates away from the edit view", async ({ cylinderDetails }) => {
    await cylinderDetails.gotoUnsavedChangesDialog()
    await expect(cylinderDetails.inputName).toBeVisible()

    await cylinderDetails.unsavedChangesDialog.waitFor({ state: 'visible' })
    await cylinderDetails.dialogLeavePage.click()

    await expect(cylinderDetails.unsavedChangesDialog).not.toBeVisible()
    await expect(cylinderDetails.inputName).not.toBeVisible()
  })
})

test.describe('Form input constraints', () => {
  test('When name exceeds 101 characters the error message is visible', async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    const name = Array.from({ length: 101 }).fill('a').join('')
    await cylinderDetails.fillEditInputs({ name })
    await cylinderDetails.saveButton.click()
    await expect(cylinderDetails.page.getByText('Length cannot exceed 100 characters')).toBeVisible()
  })
  test('When location exceeds 256 characters the error message is visible', async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    const location = Array.from({ length: 256 }).fill('a').join('')
    await cylinderDetails.fillEditInputs({ location })
    await cylinderDetails.saveButton.click()
    await expect(cylinderDetails.page.getByText('Length cannot exceed 255 characters')).toBeVisible()
  })
  test('When length exceeds 256 characters the error message is visible', async ({ cylinderDetails }) => {
    await cylinderDetails.gotoCylinderEdit()
    const lengthSideA = Array.from({ length: 256 }).fill('a').join('')
    await cylinderDetails.fillEditInputs({ lengthSideA })
    await cylinderDetails.saveButton.click()
    await expect(cylinderDetails.page.getByText('Length cannot exceed 255 characters')).toBeVisible()
  })
})

test.describe('Correct toast error message on API error response', () => {
  test('when ETag is outdated', async ({ cylinderDetails }) => {
    await cylinderDetails.mockPatchCylinderAPI(412)

    await cylinderDetails.gotoSubmittedEditForm({ name: 'New name' })
    await expect(
      cylinderDetails.page.getByText('The resource you are trying to edit has been modified by another user.')
    ).toBeVisible()
  })
  test('when server responds with unknown error', async ({ cylinderDetails }) => {
    await cylinderDetails.mockPatchCylinderAPI(500)

    await cylinderDetails.gotoSubmittedEditForm({ name: 'New name' })
    await expect(cylinderDetails.page.getByText('An error occurred. Please try again.')).toBeVisible()
  })
})
