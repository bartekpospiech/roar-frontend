import { test as base, expect } from '@playwright/test'

import {
  cookieAuthenticated,
  localPdBasicMock,
  localPdExtendedMock,
  notificationMock,
  systemSessionMock,
} from '@/mocks'
import { extendedLocalPdFactory, localPdFactory } from '@/mocks/local-pd-factory'

import { LocalPDDetails } from './pom'

const test = base.extend<{ localPdDetails: LocalPDDetails }>({
  localPdDetails: async ({ page }, use) => {
    use(new LocalPDDetails(page))
  },
})

test.beforeEach(async ({ context }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: localPdBasicMock }))
  await context.route('*/**/local-pd/key2-extended-info', async route => route.fulfill({ json: localPdExtendedMock }))
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test.describe('Local PD basic functionality', () => {
  test('screenshot test', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await localPdDetails.container.screenshot()
    await expect(localPdDetails.container).toHaveScreenshot()
  })

  test('should display local PD basic details', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await expect(localPdDetails.slot1title).toHaveText('MasterCKey')
    await expect(localPdDetails.slot2title).toHaveText('SubMaster')
  })

  test('should redirect to key details after click', async ({ localPdDetails, context, page }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.normalKeyTypeSlotTwo().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.slot2title.click()
    await expect(page).toHaveURL('https://localhost:3000/landlord/keys/4b7a9b14-a422-4adf-a319-4593348178b4')
  })

  test('should display No Key when no key in slot two', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.noKeyInSlotTwo().build() })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.slot1title).toHaveText('MasterCKey')
    await expect(localPdDetails.noKeyText).toHaveText('No key')
  })

  test('should display No Key when no key in slot one', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.noKeyInSlotOne().build() })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.slot1title).toHaveText('SubMaster')
    await expect(localPdDetails.noKeyText).toHaveText('No key')
  })

  test('should display No Key when no key in slot one & two', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.nokeyInBothSlots().build() })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.noKeyTextSlotOne).toHaveText('No key')
    await expect(localPdDetails.noKeyTextSlotTwo).toHaveText('No key')
  })

  test('should display No Key when unknown key in slot two', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.unknownKeyInSlotTwo().build() })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.slot1title).toHaveText('MasterCKey')
    await expect(localPdDetails.slot2title).toHaveText('Unknown')
  })
})

test.describe('Local PD key icon display', () => {
  test('should display key icon for key in slot', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await expect(localPdDetails.icon.locator('svg')).toHaveCount(2)
  })
  test('should display MasterCKey icon', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await expect(localPdDetails.CKeyMaster).toBeVisible()
  })
  test('should display SubMaster icon', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await expect(localPdDetails.SubMasterKey).toBeVisible()
  })

  test('should display CKey icon when key type is CKEY', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.cKeyType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.CKey).toBeVisible()
  })

  test('should display Normal icon when key type is NORMAL', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.normalKeyType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.NormalKey).toBeVisible()
  })

  test('should display Quartz icon when key type is QUARTZ', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.quartzKeyType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.QuartzKey).toBeVisible()
  })

  test('should display Dynamic icon when key type is DYNAMIC', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.dynamicKeyType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.DynamicKey).toBeVisible()
  })

  test('should display Unknown icon when key type is unknown', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.unknownKeyType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.DynamicKey).not.toBeVisible()
    await expect(localPdDetails.CKeyMaster).not.toBeVisible()
    await expect(localPdDetails.CKey).not.toBeVisible()
    await expect(localPdDetails.SubMasterKey).not.toBeVisible()
    await expect(localPdDetails.NormalKey).not.toBeVisible()
    await expect(localPdDetails.QuartzKey).not.toBeVisible()
    await expect(localPdDetails.icon.locator('svg')).toHaveCount(1)
    await expect(localPdDetails.icon.locator('svg')).toBeVisible()
  })

  test('should display MasterCKey Bluetooth icon when key type is MasterCKey and bluetoothSupported is true', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.masterCKeyBluetoothType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.CKeyMasterBl).toBeVisible()
  })

  test('should display CKey Bluetooth icon when key type is CKEY and bluetoothSupported is true', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.cKeyBluetoothType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.CKeyBl).toBeVisible()
  })

  test('should display SubMaster Bluetooth icon when key type is SubMaster and bluetoothSupported is true', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.subMasterKeyBluetoothType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.SubMasterKeyBl).toBeVisible()
  })

  test('should display Normal Bluetooth icon when key type is Normal and bluetoothSupported is true', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.normalKeyBluetoothType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.NormalKeyBl).toBeVisible()
  })

  test('should display Quartz Bluetooth icon when key type is Quartz and bluetoothSupported is true', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.quartzKeyBluetoothType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.QuartzKeyBl).toBeVisible()
  })

  test('should display Dynamic Bluetooth icon when key type is Dynamic and bluetoothSupported is true', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.dynamicKeyBluetoothType().build(),
      })
    )
    await localPdDetails.goto()
    await expect(localPdDetails.DynamicKeyBl).toBeVisible()
  })
})

test.describe('Local PD extended info', () => {
  test('screenshot test of extended info popover', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await localPdDetails.keyBoxPopover.screenshot()
    await expect(localPdDetails.keyBoxPopover).toHaveScreenshot()
  })

  test('should display local PD extended details', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.slot1Marking).toBeVisible()
    await expect(localPdDetails.slot1Marking).toHaveText('MasterCKey')
    await expect(localPdDetails.slot1Name).toBeVisible()
    await expect(localPdDetails.slot1Name).toHaveText('Master1')
    await expect(localPdDetails.slot2Marking).toBeVisible()
    await expect(localPdDetails.slot2Marking).toHaveText('SubMaster')
    await expect(localPdDetails.slot2Name).toBeVisible()
    await expect(localPdDetails.slot2Name).toHaveText('SubMaster1')
  })

  test('should display Unknown when key in slot is unknown', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.unknownKeyInSlotTwo().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.slot1Marking).toBeVisible()
    await expect(localPdDetails.slot1Marking).toHaveText('MasterCKey')
    await expect(localPdDetails.slot1Name).toBeVisible()
    await expect(localPdDetails.slot1Name).toHaveText('Master1')
    await expect(localPdDetails.slot2Marking).toBeVisible()
    await expect(localPdDetails.slot2Marking).toHaveText('Unknown key')
    await expect(localPdDetails.slot2Name).toBeVisible()
    await expect(localPdDetails.slot2Name).toHaveText('Unknown key')
  })

  test('should not be possible to click on get key status when UNKNOWN key is in slot two', async ({
    localPdDetails,
    context,
  }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.unknownKeyInSlotTwo().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.slot2Marking).toBeVisible()
    await expect(localPdDetails.slot2Marking).toHaveText('Unknown key')
    await expect(localPdDetails.slot2Name).toBeVisible()
    await expect(localPdDetails.slot2Name).toHaveText('Unknown key')
    await expect(localPdDetails.getKeyStatusButton).toBeDisabled()
  })

  test('disabled get key status button should have have tooltip with ', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({
        json: localPdFactory.unknownKeyInSlotTwo().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.getKeyStatusButton).toBeDisabled()
    await localPdDetails.getKeyStatusButton.hover()
    await expect(localPdDetails.page.getByRole('tooltip')).toBeVisible()
    await expect(localPdDetails.page.getByRole('tooltip')).toHaveText(
      'Insert a C-key into the LocalPD to get the key status'
    )
  })
  test('should display No Key when no key in slot two', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.noKeyInSlotTwo().build() })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.slot1Marking).toBeVisible()
    await expect(localPdDetails.slot1Marking).toHaveText('MasterCKey')
    await expect(localPdDetails.slot1Name).toBeVisible()
    await expect(localPdDetails.slot1Name).toHaveText('Master1')
    await expect(localPdDetails.slotMarkingEmpty).toBeVisible()
    await expect(localPdDetails.slotMarkingEmpty).toHaveText('No key')
    await expect(localPdDetails.slotNameEmpty).toBeVisible()
    await expect(localPdDetails.slotNameEmpty).toHaveText('No key')
  })

  test('should display No Key when no key in slot one', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.noKeyInSlotOne().build() })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.slot2Marking).toBeVisible()
    await expect(localPdDetails.slot2Marking).toHaveText('SubMaster')
    await expect(localPdDetails.slot2Name).toBeVisible()
    await expect(localPdDetails.slot2Name).toHaveText('SubMaster1')
    await expect(localPdDetails.slotMarkingEmpty).toBeVisible()
    await expect(localPdDetails.slotMarkingEmpty).toHaveText('No key')
    await expect(localPdDetails.slotNameEmpty).toBeVisible()
    await expect(localPdDetails.slotNameEmpty).toHaveText('No key')
  })

  test('should display No Key when no key in slot one & two', async ({ localPdDetails, context }) => {
    await context.route('*/**/basic-info', async route =>
      route.fulfill({ json: localPdFactory.nokeyInBothSlots().build() })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.slotMarkingEmpty).toHaveCount(2)
    await expect(localPdDetails.slotMarkingEmpty.first()).toHaveText('No key')
    await expect(localPdDetails.slotMarkingEmpty.nth(1)).toHaveText('No key')
    await expect(localPdDetails.slotNameEmpty).toHaveCount(2)
    await expect(localPdDetails.slotNameEmpty.first()).toHaveText('No key')
    await expect(localPdDetails.slotNameEmpty.nth(1)).toHaveText('No key')
  })

  test('screenshot test of extended info details', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await localPdDetails.keyBoxPopover.screenshot()
    await expect(localPdDetails.keyBoxPopover).toHaveScreenshot()
  })

  test('should fetch extended info when clicking get key status button', async ({ localPdDetails }) => {
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBatteryLevel).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toHaveText('Excellent')
    await expect(localPdDetails.timeInKey).toBeVisible()
    await expect(localPdDetails.timeInKey).toHaveText('05-10-2025, 01:58')
    await expect(localPdDetails.firmwareVersion).toBeVisible()
    await expect(localPdDetails.firmwareVersion).toHaveText('16.3.6124')
    await expect(localPdDetails.firmwareVersionExpected).toBeVisible()
    await expect(localPdDetails.firmwareVersionExpected).toHaveText('16.3.6124')
  })

  test('should display warning when firmware version mismatch', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.firmwareMismatch().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.firmwareVersion).toBeVisible()
    await expect(localPdDetails.firmwareVersion).toHaveText('16.3.6123')
    await expect(localPdDetails.firmwareVersionExpected).toBeVisible()
    await expect(localPdDetails.firmwareVersionExpected).toHaveText('16.3.6124')
    await expect(localPdDetails.firmwareMismatchAlert).toHaveText('The key has an unexpected firmware version')
  })

  test('should not display warning when firmware version match', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.noExtendedInfo().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.firmwareVersion).toBeVisible()
    await expect(localPdDetails.firmwareVersion).toHaveText('16.3.6124')
    await expect(localPdDetails.firmwareVersionExpected).toBeVisible()
    await expect(localPdDetails.firmwareVersionExpected).toHaveText('16.3.6124')
    await expect(localPdDetails.firmwareMismatchAlert).toHaveCount(0)
  })

  test('should not display battery level when not available', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.noBatteryLevel().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toHaveCount(0)
  })
})

test.describe('Local PD extended info battery levels', () => {
  test('should display battery level Excellent', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.extended().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toHaveText('Excellent')
    await expect(localPdDetails.batteryLevelExcellent).toBeVisible()
  })

  test('should display battery level Normal', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.batteryNormal().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toHaveText('Normal')
    await expect(localPdDetails.batteryLevelNormal).toBeVisible()
  })

  test('should display battery level Low', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.batteryLow().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toHaveText('Low')
    await expect(localPdDetails.batteryLevelLow).toBeVisible()
  })

  test('should display battery level Critical', async ({ localPdDetails, context }) => {
    await context.route('*/**/local-pd/key2-extended-info', async route =>
      route.fulfill({
        json: extendedLocalPdFactory.batteryCritical().build(),
      })
    )
    await localPdDetails.goto()
    await localPdDetails.keyBoxPopoverButton.click()
    await localPdDetails.getKeyStatusButton.click()
    await expect(localPdDetails.keyBoxPopover).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toBeVisible()
    await expect(localPdDetails.keyBatteryLevel).toHaveText('Critical')
    await expect(localPdDetails.batteryLevelCritical).toBeVisible()
  })
})
