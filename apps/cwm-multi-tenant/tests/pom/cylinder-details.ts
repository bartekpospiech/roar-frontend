import { Locator, Page } from '@playwright/test'
import { cylinderDetailsMock } from '@roar/mocks'

type EditInputFields = { name?: string; location?: string; lengthSideA?: string; lengthSideB?: string }

export class CylinderDetailsPage {
  // Cylinder Edit Locators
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

  // Cylinder Details First Tab Locators
  readonly informationTab: Locator
  readonly cylinderName: Locator
  readonly cylinderMarking: Locator
  readonly cylinderStatus: Locator
  readonly cylinderInformationHeader: Locator
  readonly cylinderLocationHeader: Locator
  readonly cylinderLocationText: Locator
  readonly cylinderGroupText: Locator
  readonly doubleCylinderModelText: Locator
  readonly singleCylinderModelText: Locator
  readonly singleCylinderTypeText: Locator
  readonly singleCylinderFirmwareText: Locator
  readonly singleCylinderLengthText: Locator

  // SideA
  readonly cylinderSideAHeader: Locator
  readonly cylinderSideATypeHeader: Locator
  readonly cylinderSideATypeText: Locator
  readonly cylinderSideAFirmwareHeader: Locator
  readonly cylinderSideAFirmwareText: Locator
  readonly cylinderSideALengthHeader: Locator
  readonly cylinderSideALengthText: Locator

  // SideB
  readonly cylinderSideBHeader: Locator
  readonly cylinderSideBTypeHeader: Locator
  readonly cylinderSideBTypeText: Locator
  readonly cylinderSideBFirmwareHeader: Locator
  readonly cylinderSideBFirmwareText: Locator
  readonly cylinderSideBLengthHeader: Locator
  readonly cylinderSideBLengthText: Locator

  // Icons
  readonly singleEIcon: Locator
  readonly singleMIcon: Locator
  readonly doubleEECylinderIcon: Locator
  readonly doubleEMCylinderIcon: Locator
  readonly doubleMECylinderIcon: Locator
  readonly doubleMMCylinderIcon: Locator

  readonly aSideEECylinderIcon: Locator
  readonly aSideEMCylinderIcon: Locator
  readonly aSideMECylinderIcon: Locator
  readonly aSideMCylinderIcon: Locator

  readonly bSideEECylinderIcon: Locator
  readonly bSideEMCylinderIcon: Locator
  readonly bSideMECylinderIcon: Locator
  readonly bSideMCylinderIcon: Locator

  constructor(page: Page) {
    // Cylinder Edit Locators
    this.page = page
    this.informationHeader = page.getByRole('heading', { name: 'Information', level: 2 })
    this.editButton = page.getByTestId('edit-cylinder-button')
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

    // Cylinder Details First Tab Locators
    this.informationTab = page.getByTestId('tabs-trigger-0')
    this.cylinderName = page.getByTestId('cylinder-name')
    this.cylinderMarking = page.getByTestId('cylinder-marking')
    this.cylinderStatus = page.getByTestId('cylinder-status')
    this.cylinderInformationHeader = page.getByTestId('cylinder-information-header')
    this.cylinderLocationHeader = page.getByTestId('cylinder-location-header')
    this.cylinderLocationText = page.getByTestId('cylinder-location-text')
    this.cylinderGroupText = page.getByTestId('cylinder-group-text')
    this.doubleCylinderModelText = page.getByTestId('double-cylinder-model-text')
    this.singleCylinderModelText = page.getByTestId('single-cylinder-model-text')
    this.singleCylinderTypeText = page.getByTestId('single-cylinder-type-text')
    this.singleCylinderFirmwareText = page.getByTestId('single-cylinder-firmware-text')
    this.singleCylinderLengthText = page.getByTestId('single-cylinder-length-text')

    // SideA
    this.cylinderSideAHeader = page.getByTestId('cylinder-sideA-header')
    this.cylinderSideATypeHeader = page.getByTestId('cylinder-sideA-type-header')
    this.cylinderSideATypeText = page.getByTestId('cylinder-sideA-type-text')
    this.cylinderSideAFirmwareHeader = page.getByTestId('cylinder-sideA-firmware-header')
    this.cylinderSideAFirmwareText = page.getByTestId('cylinder-sideA-firmware-text')
    this.cylinderSideALengthHeader = page.getByTestId('cylinder-sideA-length-header')
    this.cylinderSideALengthText = page.getByTestId('cylinder-sideA-length-text')

    // SideB
    this.cylinderSideBHeader = page.getByTestId('cylinder-sideB-header')
    this.cylinderSideBTypeHeader = page.getByTestId('cylinder-sideB-type-header')
    this.cylinderSideBTypeText = page.getByTestId('cylinder-sideB-type-text')
    this.cylinderSideBFirmwareHeader = page.getByTestId('cylinder-sideB-firmware-header')
    this.cylinderSideBFirmwareText = page.getByTestId('cylinder-sideB-firmware-text')
    this.cylinderSideBLengthHeader = page.getByTestId('cylinder-sideB-length-header')
    this.cylinderSideBLengthText = page.getByTestId('cylinder-sideB-length-text')

    // Icons
    this.singleEIcon = page.getByTestId('cylinder-single-E-icon')
    this.singleMIcon = page.getByTestId('cylinder-single-M-icon')
    this.doubleEECylinderIcon = page.getByTestId('cylinder-double-EE-icon')
    this.doubleEMCylinderIcon = page.getByTestId('cylinder-double-EM-icon')
    this.doubleMECylinderIcon = page.getByTestId('cylinder-double-ME-icon')
    this.doubleMMCylinderIcon = page.getByTestId('cylinder-double-MM-icon')

    this.aSideEECylinderIcon = page.getByTestId('cylinder-EE-sideA-icon')
    this.aSideEMCylinderIcon = page.getByTestId('cylinder-EM-sideA-icon')
    this.aSideMECylinderIcon = page.getByTestId('cylinder-ME-sideA-icon')
    this.aSideMCylinderIcon = page.getByTestId('cylinder-M-sideA-icon')

    this.bSideEECylinderIcon = page.getByTestId('cylinder-EE-sideB-icon')
    this.bSideEMCylinderIcon = page.getByTestId('cylinder-EM-sideB-icon')
    this.bSideMECylinderIcon = page.getByTestId('cylinder-ME-sideB-icon')
    this.bSideMCylinderIcon = page.getByTestId('cylinder-M-sideB-icon')
  }

  async goto() {
    await this.page.goto(CylinderDetailsPage.CYLINDER_DETAILS_URL)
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

  async mockGetCylinderAPI(json: object = cylinderDetailsMock, status?: number) {
    await this.page.route('*/**/cylinder/*', async route => {
      if (route.request().method() === 'GET') {
        await route.fulfill({
          json,
          headers: { etag: '0', 'access-control-expose-headers': 'etag' },
          status,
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
