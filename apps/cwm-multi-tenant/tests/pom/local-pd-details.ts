import { Locator, Page } from '@playwright/test'

type SlotIndex = 1 | 2
type BatteryLevel = 'EXCELLENT' | 'NORMAL' | 'LOW' | 'CRITICAL'
type KeyType = 'MASTER_CKEY' | 'CKEY' | 'SUBMASTER_CKEY' | 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'UNKNOWN'

export class LocalPDDetails {
  // core
  readonly page: Page
  readonly container: Locator
  readonly icon: Locator
  readonly keyBoxPopover: Locator
  readonly keyBoxPopoverButton: Locator
  readonly getKeyStatusButton: Locator

  // specific locators kept for backwards compatibility with your tests
  readonly slot1title: Locator
  readonly slot2title: Locator
  readonly noKeyText: Locator
  readonly noKeyTextSlotOne: Locator
  readonly noKeyTextSlotTwo: Locator

  readonly slot1Marking: Locator
  readonly slot1Name: Locator
  readonly slot2Marking: Locator
  readonly slot2Name: Locator
  readonly slotMarkingEmpty: Locator
  readonly slotNameEmpty: Locator

  readonly keyBatteryLevel: Locator
  readonly timeInKey: Locator
  readonly firmwareVersion: Locator
  readonly firmwareVersionExpected: Locator
  readonly firmwareMismatchAlert: Locator

  // icon variants (non-BT + BT)
  readonly CKeyMaster: Locator
  readonly CKeyMasterBl: Locator
  readonly CKey: Locator
  readonly CKeyBl: Locator
  readonly SubMasterKey: Locator
  readonly SubMasterKeyBl: Locator
  readonly NormalKey: Locator
  readonly NormalKeyBl: Locator
  readonly QuartzKey: Locator
  readonly QuartzKeyBl: Locator
  readonly DynamicKey: Locator
  readonly DynamicKeyBl: Locator

  // battery states
  readonly batteryLevelExcellent: Locator
  readonly batteryLevelNormal: Locator
  readonly batteryLevelLow: Locator
  readonly batteryLevelCritical: Locator

  constructor(page: Page) {
    this.page = page

    // roots
    this.container = page.getByTestId('topbar.key-box')
    this.icon = this.container.getByTestId('key-icon')
    this.keyBoxPopover = page.getByTestId('key-box-popover')
    this.keyBoxPopoverButton = this.container.getByTestId('key-box-popover-button')
    this.getKeyStatusButton = page.getByTestId('get-key-status-button')

    // titles
    const markingTexts = this.container.getByTestId('key-marking-text')
    const noKeyTexts = this.container.getByTestId('key-marking-no-key')
    this.slot1title = markingTexts.nth(0)
    this.slot2title = markingTexts.nth(1)
    this.noKeyText = noKeyTexts
    this.noKeyTextSlotOne = noKeyTexts.nth(0)
    this.noKeyTextSlotTwo = noKeyTexts.nth(1)

    // popover fields
    this.slot1Marking = this.keyBoxPopover.getByTestId('extended-slot1-marking')
    this.slot1Name = this.keyBoxPopover.getByTestId('extended-slot1-name')
    this.slot2Marking = this.keyBoxPopover.getByTestId('extended-slot2-marking')
    this.slot2Name = this.keyBoxPopover.getByTestId('extended-slot2-name')
    this.slotMarkingEmpty = this.keyBoxPopover.getByTestId('key-marking-no-key')
    this.slotNameEmpty = this.keyBoxPopover.getByTestId('key-name-no-key')
    this.keyBatteryLevel = this.keyBoxPopover.getByTestId('key-battery-level')
    this.timeInKey = this.keyBoxPopover.getByTestId('time-in-key')
    this.firmwareVersion = this.keyBoxPopover.getByTestId('firmware-version')
    this.firmwareVersionExpected = this.keyBoxPopover.getByTestId('firmware-version-expected')
    this.firmwareMismatchAlert = this.keyBoxPopover.getByTestId('firmware-mismatch-alert')

    // icons (non-BT)
    this.CKeyMaster = this.icon.getByTestId('c-key-master')
    this.CKey = this.icon.getByTestId('c-key')
    this.SubMasterKey = this.icon.getByTestId('sub-master-key')
    this.NormalKey = this.icon.getByTestId('normal-key')
    this.QuartzKey = this.icon.getByTestId('quartz-key')
    this.DynamicKey = this.icon.getByTestId('dynamic-key')

    // icons (BT)
    this.CKeyMasterBl = this.icon.getByTestId('c-key-master-bluetooth')
    this.CKeyBl = this.icon.getByTestId('c-key-bluetooth')
    this.SubMasterKeyBl = this.icon.getByTestId('sub-master-key-bluetooth')
    this.NormalKeyBl = this.icon.getByTestId('normal-key-bluetooth')
    this.QuartzKeyBl = this.icon.getByTestId('quartz-key-bluetooth')
    this.DynamicKeyBl = this.icon.getByTestId('dynamic-key-bluetooth')

    // battery statuses
    this.batteryLevelExcellent = this.keyBoxPopover.getByTestId('battery-excellent')
    this.batteryLevelNormal = this.keyBoxPopover.getByTestId('battery-normal')
    this.batteryLevelLow = this.keyBoxPopover.getByTestId('battery-low')
    this.batteryLevelCritical = this.keyBoxPopover.getByTestId('battery-critical')
  }

  async goto() {
    await this.page.goto('/landlord/dashboard')
  }

  async openPopover() {
    await this.keyBoxPopoverButton.click()
    await this.keyBoxPopover.waitFor({ state: 'visible' })
  }

  async clickGetKeyStatus() {
    await this.getKeyStatusButton.click()
  }

  slotTitle(slot: SlotIndex): Locator {
    return this.container.getByTestId('key-marking-text').nth(slot - 1)
  }

  slotNoKey(slot: SlotIndex): Locator {
    return this.container.getByTestId('key-marking-no-key').nth(slot - 1)
  }

  battery(level: BatteryLevel): Locator {
    return this.keyBoxPopover.getByTestId(`battery-${level}`)
  }

  keyIcon(type: KeyType, opts?: { bluetooth?: boolean }): Locator {
    const id = opts?.bluetooth ? `${type}-bluetooth` : type
    return this.icon.getByTestId(id)
  }
}
