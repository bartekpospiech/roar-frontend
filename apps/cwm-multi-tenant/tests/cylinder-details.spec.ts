import { test as base, expect, Locator } from '@playwright/test'
import { CylinderDetails, type CylinderType } from '@roar/api'
import { basicInfoMock, cylinderFactory, notificationMock, systemSessionFactory } from '@roar/mocks'

import { CylinderDetailsPage, PickLanguagePage } from './pom'

const test = base.extend<{ cylinderDetails: CylinderDetailsPage; pickLanguage: PickLanguagePage }>({
  cylinderDetails: async ({ page }, use) => {
    use(new CylinderDetailsPage(page))
  },
  pickLanguage: async ({ page }, use) => {
    use(new PickLanguagePage(page))
  },
})

test.beforeEach(async ({ context }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await context.route('*/**/session', async route =>
    route.fulfill({ json: systemSessionFactory.cylinder('FULL').build() })
  )
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test.describe('Elements displayed on the UI are the same as provided by the API', () => {
  // double ElectronicMechanical cylinder
  const cylinder = cylinderFactory.plugB('MECHANICAL' as CylinderType, 'domainName', 'groupName').build()

  test.beforeEach('Mock the API and go to cylinder details', async ({ cylinderDetails }) => {
    await cylinderDetails.mockGetCylinderAPI(cylinder)
    await cylinderDetails.goto()
  })
  const capitalizeFirstLetter = (input: string): string =>
    input
      .replace(/_/g, ' ')
      .trim()
      .split(/\s+/)
      .map((word, index) =>
        index === 0 ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : word.toLowerCase()
      )
      .join(' ')

  const testCases: {
    name: string
    getLocator: (details: CylinderDetailsPage) => Locator
    expected: string | null
  }[] = [
    {
      name: 'Cylinder name',
      getLocator: d => d.cylinderName,
      expected: cylinder.name,
    },
    {
      name: 'Cylinder marking',
      getLocator: d => d.cylinderMarking,
      expected: cylinder.marking,
    },
    {
      name: 'Cylinder status',
      getLocator: d => d.cylinderStatus,
      expected: capitalizeFirstLetter(cylinder.status),
    },
    {
      name: 'Cylinder location',
      getLocator: d => d.cylinderLocationText,
      expected: cylinder.location,
    },
    {
      name: 'Cylinder group',
      getLocator: d => d.cylinderGroupText,
      expected:
        cylinder.plugA?.type === ('ELECTRONIC' as CylinderType.ELECTRONIC)
          ? (cylinder.plugA?.group?.name as string)
          : '',
    },
    {
      name: 'Cylinder model',
      getLocator: d => d.doubleCylinderModelText,
      expected: cylinder.cylinderModel,
    },
    {
      name: 'Side A type',
      getLocator: d => d.cylinderSideATypeText,
      expected: capitalizeFirstLetter(cylinder.plugA?.type),
    },
    {
      name: 'Side A firmware',
      getLocator: d => d.cylinderSideAFirmwareText,
      expected: cylinder.plugA?.type === ('ELECTRONIC' as CylinderType.ELECTRONIC) ? cylinder.plugA?.firmware : '',
    },
    {
      name: 'Side A length',
      getLocator: d => d.cylinderSideALengthText,
      expected: cylinder.lengthSideA,
    },
    {
      name: 'Side B type',
      getLocator: d => d.cylinderSideBTypeText,
      expected: capitalizeFirstLetter(cylinder.plugB?.type as string),
    },
    {
      name: 'Side B length',
      getLocator: d => d.cylinderSideBLengthText,
      expected: cylinder.lengthSideB,
    },
  ]
  for (const { name, getLocator, expected } of testCases) {
    test(`${name} should match the one provided by the API`, async ({ cylinderDetails }) => {
      const locator = getLocator(cylinderDetails)
      await expect(locator).toHaveText(expected as string)
    })
  }
})

test.describe('Empty fields are replaced with the placeholder', () => {
  const MODEL_AND_LENGTH_PLACEHOLDER = 'Not specified'
  const FIRMWARE_PLACEHOLDER = 'Unknown'
  const cylinder = cylinderFactory
    .double()
    .location('')
    .model('')
    .lengthSideA('')
    .lengthSideB('')
    .plugA('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '')
    .plugB('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '')
    .build()

  test.beforeEach('Mock the API and go to cylinder details', async ({ cylinderDetails }) => {
    await cylinderDetails.mockGetCylinderAPI(cylinder)
    await cylinderDetails.goto()
  })

  const testCases: {
    name: string
    getLocator: (details: CylinderDetailsPage) => Locator
    expected: string
    skip?: boolean
  }[] = [
    {
      name: 'Empty cylinder location',
      getLocator: d => d.inputLocation,
      expected: MODEL_AND_LENGTH_PLACEHOLDER,
      skip: true, // bug MCM-49387 reported
    },
    {
      name: 'Empty cylinder model',
      getLocator: d => d.doubleCylinderModelText,
      expected: MODEL_AND_LENGTH_PLACEHOLDER,
    },
    {
      name: 'Empty cylinder length sideA',
      getLocator: d => d.cylinderSideALengthText,
      expected: MODEL_AND_LENGTH_PLACEHOLDER,
    },
    {
      name: 'Empty cylinder length sideB',
      getLocator: d => d.cylinderSideBLengthText,
      expected: MODEL_AND_LENGTH_PLACEHOLDER,
    },
    {
      name: 'Empty cylinder plugA firmware',
      getLocator: d => d.cylinderSideAFirmwareText,
      expected: FIRMWARE_PLACEHOLDER,
    },
    {
      name: 'Empty cylinder plugB firmware',
      getLocator: d => d.cylinderSideBFirmwareText,
      expected: FIRMWARE_PLACEHOLDER,
    },
  ]

  for (const { name, getLocator, expected, skip } of testCases) {
    const testFn = skip ? test.skip : test
    testFn(`${name} is replaced with "${expected}"`, async ({ cylinderDetails }) => {
      await expect(getLocator(cylinderDetails)).toHaveText(expected)
    })
  }
})

test.describe('Elements with max length are displayed in a wrapped way', () => {
  const LONG_STRING_100 = 'a'.repeat(100)
  const LONG_STRING_255 = 'b'.repeat(255)
  const cylinder = cylinderFactory
    .double()
    .name(LONG_STRING_100)
    .marking(LONG_STRING_255)
    .location(LONG_STRING_255)
    .plugA('ELECTRONIC' as CylinderType, 'domainName', LONG_STRING_255, '21.1.1')
    .model(LONG_STRING_255)
    .lengthSideA(LONG_STRING_255)
    .lengthSideB(LONG_STRING_255)
    .build()

  test.beforeEach('Mock the API and go to cylinder details', async ({ cylinderDetails }) => {
    await cylinderDetails.mockGetCylinderAPI(cylinder)
    await cylinderDetails.goto()
  })

  async function expectTextIsWrapped(locator: Locator) {
    const { lineHeight, height } = await locator.evaluate(el => {
      const styles = getComputedStyle(el)
      return {
        lineHeight: parseFloat(styles.lineHeight) || 0,
        height: (el as HTMLElement).offsetHeight || 0,
      }
    })
    expect(height).toBeGreaterThan(lineHeight)
  }

  const testCases: {
    name: string
    getLocator: (details: CylinderDetailsPage) => Locator
    skip?: boolean
  }[] = [
    { name: 'Cylinder name (100 chars)', getLocator: d => d.cylinderName },
    { name: 'Cylinder marking (255 chars)', getLocator: d => d.cylinderMarking },
    { name: 'Cylinder location (255 chars)', getLocator: d => d.cylinderLocationText, skip: true }, // bug MCM-49389 reported
    { name: 'Cylinder group (255 chars)', getLocator: d => d.cylinderGroupText, skip: true }, // bug MCM-49389 reported
    { name: 'Cylinder model (255 chars)', getLocator: d => d.doubleCylinderModelText, skip: true }, // bug MCM-49389 reported
    { name: 'Cylinder length A (255 chars)', getLocator: d => d.cylinderSideALengthText },
    { name: 'Cylinder length B (255 chars)', getLocator: d => d.cylinderSideBLengthText },
  ]

  for (const { name, getLocator, skip } of testCases) {
    const testFn = skip ? test.skip : test
    testFn(`${name} is wrapped`, async ({ cylinderDetails }) => {
      await expectTextIsWrapped(getLocator(cylinderDetails))
    })
  }
})

test.describe('Strings with leading/trailing whitespaces displayed without them', () => {
  const LEADING_AND_TRAILING_WHITESPACES_STRING = '  gsfasfsddsb '
  const TRIMMED_STRING = LEADING_AND_TRAILING_WHITESPACES_STRING.trim()
  const cylinder = cylinderFactory
    .double()
    .name(LEADING_AND_TRAILING_WHITESPACES_STRING)
    .location(LEADING_AND_TRAILING_WHITESPACES_STRING)
    .lengthSideA(LEADING_AND_TRAILING_WHITESPACES_STRING)
    .lengthSideB(LEADING_AND_TRAILING_WHITESPACES_STRING)
    .build()

  test.beforeEach('Mock the API and go to cylinder details', async ({ cylinderDetails }) => {
    await cylinderDetails.mockGetCylinderAPI(cylinder)
    await cylinderDetails.goto()
  })

  const testCases: {
    name: string
    getLocator: (details: CylinderDetailsPage) => Locator
  }[] = [
    { name: 'Cylinder name', getLocator: d => d.cylinderName },
    { name: 'Cylinder location', getLocator: d => d.cylinderLocationText },
    { name: 'Cylinder length sideA', getLocator: d => d.cylinderSideALengthText },
    { name: 'Cylinder length sideB', getLocator: d => d.cylinderSideBLengthText },
  ]

  for (const { name, getLocator } of testCases) {
    test(`${name} is displayed without leading/trailing whitespaces`, async ({ cylinderDetails }) => {
      await expect(getLocator(cylinderDetails)).toHaveText(TRIMMED_STRING)
    })
  }
})

test.describe('Different combinations of cylinder plugs display the appropriate elements', () => {
  type FieldCheck = {
    name: string
    locator: (details: CylinderDetailsPage) => Locator
    skip?: boolean
  }
  type CylinderCase = {
    name: string
    cylinderData: CylinderDetails
    visible: FieldCheck[]
    hidden?: FieldCheck[]
  }

  const cylinderCases: CylinderCase[] = [
    {
      name: 'Single Mechanical Cylinder',
      // Single Mechanical cylinder
      cylinderData: cylinderFactory.plugA('MECHANICAL' as CylinderType).build(),
      visible: [
        { name: 'Single M Icon', locator: (d: CylinderDetailsPage) => d.singleMIcon },
        { name: 'Cylinder Type Text', locator: (d: CylinderDetailsPage) => d.singleCylinderTypeText },
        { name: 'Cylinder Model Text', locator: (d: CylinderDetailsPage) => d.singleCylinderModelText },
        { name: 'Cylinder Length Text', locator: (d: CylinderDetailsPage) => d.singleCylinderLengthText },
      ],
      hidden: [
        { name: 'Cylinder Group Text', locator: (d: CylinderDetailsPage) => d.cylinderGroupText },
        { name: 'Cylinder Firmware Text', locator: (d: CylinderDetailsPage) => d.cylinderSideAFirmwareText },
      ],
    },
    {
      name: 'Single Electronic Cylinder',
      // Single Electronic cylinder
      cylinderData: cylinderFactory.build(),
      visible: [
        { name: 'Single E Icon', locator: (d: CylinderDetailsPage) => d.singleEIcon },
        { name: 'Cylinder Group Text', locator: (d: CylinderDetailsPage) => d.cylinderGroupText },
        { name: 'Cylinder Firmware Text', locator: (d: CylinderDetailsPage) => d.singleCylinderFirmwareText },
        { name: 'Cylinder Type Text', locator: (d: CylinderDetailsPage) => d.singleCylinderTypeText },
        { name: 'Cylinder Model Text', locator: (d: CylinderDetailsPage) => d.singleCylinderModelText },
        { name: 'Cylinder Length Text', locator: (d: CylinderDetailsPage) => d.singleCylinderLengthText },
      ],
    },
    {
      name: 'Double Electronic-Mechanical Cylinder',
      // Double Electronic Mechanical Cylinder
      cylinderData: cylinderFactory.plugB('MECHANICAL' as CylinderType, 'domainName').build(),
      visible: [
        { name: 'Double EM Icon', locator: (d: CylinderDetailsPage) => d.doubleEMCylinderIcon },
        { name: 'Cylinder Group Text', locator: (d: CylinderDetailsPage) => d.cylinderGroupText },
        { name: 'Double Cylinder Model Text', locator: (d: CylinderDetailsPage) => d.doubleCylinderModelText },
        { name: 'Cylinder SideA Header', locator: (d: CylinderDetailsPage) => d.cylinderSideAHeader },
        { name: 'Cylinder SideA EM Icon', locator: (d: CylinderDetailsPage) => d.aSideEMCylinderIcon },
        { name: 'Cylinder SideA Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideATypeText },
        { name: 'Cylinder SideA Firmware Text', locator: (d: CylinderDetailsPage) => d.cylinderSideAFirmwareText },
        { name: 'Cylinder SideA Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideALengthText },
        { name: 'Cylinder SideB Header', locator: (d: CylinderDetailsPage) => d.cylinderSideBHeader },
        { name: 'Cylinder SideB EM Icon', locator: (d: CylinderDetailsPage) => d.bSideEMCylinderIcon },
        { name: 'Cylinder SideB Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBTypeText },
        { name: 'Cylinder SideB Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBLengthText },
      ],
    },
    {
      name: 'Double Mechanical-Electronic Cylinder',
      // Double Mechanical Electronic cylinder
      cylinderData: cylinderFactory
        .plugA('MECHANICAL' as CylinderType, 'domainName')
        .plugB('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '21.1.1')
        .build(),
      visible: [
        { name: 'Double ME Icon', locator: (d: CylinderDetailsPage) => d.doubleMECylinderIcon },
        { name: 'Cylinder Group Text', locator: (d: CylinderDetailsPage) => d.cylinderGroupText, skip: true }, // bug MCM-49288 reported
        { name: 'Double Cylinder Model Text', locator: (d: CylinderDetailsPage) => d.doubleCylinderModelText },
        { name: 'Cylinder SideA Header', locator: (d: CylinderDetailsPage) => d.cylinderSideAHeader },
        { name: 'Cylinder SideA ME Icon', locator: (d: CylinderDetailsPage) => d.aSideMECylinderIcon },
        { name: 'Cylinder SideA Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideATypeText },
        { name: 'Cylinder SideA Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideALengthText },
        { name: 'Cylinder SideB Header', locator: (d: CylinderDetailsPage) => d.cylinderSideBHeader },
        { name: 'Cylinder SideB ME Icon', locator: (d: CylinderDetailsPage) => d.bSideMECylinderIcon },
        { name: 'Cylinder SideB Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBTypeText },
        { name: 'Cylinder SideB Firmware Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBFirmwareText },
        { name: 'Cylinder SideB Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBLengthText },
      ],
    },
    {
      name: 'Double Mechanical-Mechanical Cylinder',
      // Double Mechanical Mechanical cylinder
      cylinderData: cylinderFactory
        .plugA('MECHANICAL' as CylinderType, 'domainName')
        .plugB('MECHANICAL' as CylinderType, 'domainName')
        .build(),
      visible: [
        { name: 'Double MM Icon', locator: (d: CylinderDetailsPage) => d.doubleMMCylinderIcon },
        { name: 'Double Cylinder Model Text', locator: (d: CylinderDetailsPage) => d.doubleCylinderModelText },
        { name: 'Cylinder SideA Header', locator: (d: CylinderDetailsPage) => d.cylinderSideAHeader },
        { name: 'Cylinder SideA M Icon', locator: (d: CylinderDetailsPage) => d.aSideMCylinderIcon },
        { name: 'Cylinder SideA Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideATypeText },
        { name: 'Cylinder SideA Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideALengthText },
        { name: 'Cylinder SideB Header', locator: (d: CylinderDetailsPage) => d.cylinderSideBHeader },
        { name: 'Cylinder SideB M Icon', locator: (d: CylinderDetailsPage) => d.bSideMCylinderIcon },
        { name: 'Cylinder SideB Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBTypeText },
        { name: 'Cylinder SideB Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBLengthText },
      ],
    },
    {
      name: 'Double Electronic-Electronic Cylinder',
      // Double Electronic Electronic cylinder
      cylinderData: cylinderFactory
        .plugA('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '21.1.1')
        .plugB('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '21.1.1')
        .build(),
      visible: [
        { name: 'Double EE Icon', locator: (d: CylinderDetailsPage) => d.doubleEECylinderIcon },
        { name: 'Cylinder Group Text', locator: (d: CylinderDetailsPage) => d.cylinderGroupText },
        { name: 'Double Cylinder Model Text', locator: (d: CylinderDetailsPage) => d.doubleCylinderModelText },
        { name: 'Cylinder SideA Header', locator: (d: CylinderDetailsPage) => d.cylinderSideAHeader },
        { name: 'Cylinder SideA EE Icon', locator: (d: CylinderDetailsPage) => d.aSideEECylinderIcon },
        { name: 'Cylinder SideA Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideATypeText },
        { name: 'Cylinder SideA Firmware Text', locator: (d: CylinderDetailsPage) => d.cylinderSideAFirmwareText },
        { name: 'Cylinder SideA Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideALengthText },
        { name: 'Cylinder SideB Header', locator: (d: CylinderDetailsPage) => d.cylinderSideBHeader },
        { name: 'Cylinder SideB EE Icon', locator: (d: CylinderDetailsPage) => d.bSideEECylinderIcon },
        { name: 'Cylinder SideB Type Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBTypeText },
        { name: 'Cylinder SideB Length Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBLengthText },
        { name: 'Cylinder SideB Firmware Text', locator: (d: CylinderDetailsPage) => d.cylinderSideBFirmwareText },
      ],
    },
  ]
  for (const { name, cylinderData: factory, visible, hidden } of cylinderCases) {
    test.describe(name, () => {
      test.beforeEach(async ({ cylinderDetails }) => {
        await cylinderDetails.mockGetCylinderAPI(factory)
        await cylinderDetails.goto()
      })
      for (const field of visible) {
        const testFn = field.skip ? test.skip : test
        testFn(`should display ${field.name}`, async ({ cylinderDetails }) => {
          await expect(field.locator(cylinderDetails)).toBeVisible()
        })
      }
      if (hidden) {
        for (const field of hidden) {
          const testFn = field.skip ? test.skip : test
          testFn(`should NOT display ${field.name}`, async ({ cylinderDetails }) => {
            await expect(field.locator(cylinderDetails)).not.toBeVisible()
          })
        }
      }
    })
  }
})

test.describe('Cylinder details translations are applied in the UI', () => {
  const verifyTranslation = async (
    name: string,
    locator: Locator,
    expected: { pl: string; en: string },
    pickLanguage: PickLanguagePage
  ) => {
    await test.step(`Check Polish translation for "${name}"`, async () => {
      await expect(locator).toHaveText(expected.pl)
    })

    await test.step(`Switch to English and check translation for "${name}"`, async () => {
      await pickLanguage.switchLanguage('en')
      await expect(locator).toHaveText(expected.en)
    })
  }

  const runTranslationTests = <T extends string>(
    fields: {
      name: string
      locator: (cylinderDetails: CylinderDetailsPage) => Locator
      translationKey: T
      skip?: boolean
    }[],
    translations: Record<T, { pl: string; en: string }>,
    setup: (details: CylinderDetailsPage) => Promise<void>
  ) => {
    test.beforeEach(async ({ cylinderDetails, pickLanguage }) => {
      await setup(cylinderDetails)
      await cylinderDetails.goto()
      await pickLanguage.switchLanguage('pl')
    })

    for (const field of fields) {
      const testFn = field.skip ? test.skip : test
      testFn(`"${field.name}" is translated correctly`, async ({ cylinderDetails, pickLanguage }) => {
        const locator = field.locator(cylinderDetails)
        await verifyTranslation(field.name, locator, translations[field.translationKey], pickLanguage)
      })
    }
  }

  test.describe('Empty fields placeholders are translated', () => {
    const PLACEHOLDERS = {
      location: { en: 'Location', pl: 'Lokalizacja' },
      modelAndLength: { en: 'Not specified', pl: 'Nie wskazano' },
      firmware: { en: 'Unknown', pl: 'Nieznany' },
    }

    const FIELDS_TO_CHECK = [
      {
        name: 'Location',
        locator: (d: CylinderDetailsPage) => d.cylinderLocationText,
        translationKey: 'location',
        skip: true, // bug MCM-49387 reported
      },
      {
        name: 'Model',
        locator: (d: CylinderDetailsPage) => d.doubleCylinderModelText,
        translationKey: 'modelAndLength',
      },
      {
        name: 'Length A',
        locator: (d: CylinderDetailsPage) => d.cylinderSideALengthText,
        translationKey: 'modelAndLength',
      },
      {
        name: 'Length B',
        locator: (d: CylinderDetailsPage) => d.cylinderSideBLengthText,
        translationKey: 'modelAndLength',
      },
      {
        name: 'Firmware A',
        locator: (d: CylinderDetailsPage) => d.cylinderSideAFirmwareText,
        translationKey: 'firmware',
      },
      {
        name: 'Firmware B',
        locator: (d: CylinderDetailsPage) => d.cylinderSideBFirmwareText,
        translationKey: 'firmware',
      },
    ]

    runTranslationTests(FIELDS_TO_CHECK, PLACEHOLDERS, async cylinderDetails => {
      await cylinderDetails.mockGetCylinderAPI(
        cylinderFactory
          .double()
          .location('')
          .model('')
          .lengthSideA('')
          .lengthSideB('')
          .plugA('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '')
          .plugB('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '')
          .build()
      )
    })
  })

  test.describe('Filled fields are translated', () => {
    const TRANSLATIONS = {
      information: { en: 'Information', pl: 'Informacje' },
      status: { en: 'In stock', pl: 'W magazynie' },
      location: { en: 'Location', pl: 'Lokalizacja' },
      sideAHeader: { en: 'Cylinder side A', pl: 'Strona A cylindra' },
      firmwareHeader: { en: 'Firmware', pl: 'Oprogramowanie układowe' },
      typeHeader: { en: 'Type', pl: 'Typ' },
      lengthHeader: { en: 'Length', pl: 'Długość' },
      typeElectronic: { en: 'Electronic', pl: 'Elektroniczny' },
      typeMechanic: { en: 'Mechanical', pl: 'Mechaniczny' },
      editButton: { en: 'Edit', pl: 'Edytuj' },
    }

    const FIELDS_TO_CHECK = [
      {
        name: 'Cylinder Information',
        locator: (d: CylinderDetailsPage) => d.cylinderInformationHeader,
        translationKey: 'information',
      },
      {
        name: 'Cylinder Status',
        locator: (d: CylinderDetailsPage) => d.cylinderStatus,
        translationKey: 'status',
      },
      {
        name: 'Cylinder Location Header',
        locator: (d: CylinderDetailsPage) => d.cylinderLocationHeader,
        translationKey: 'location',
      },
      {
        name: 'Cylinder SideA Header',
        locator: (d: CylinderDetailsPage) => d.cylinderSideAHeader,
        translationKey: 'sideAHeader',
      },
      {
        name: 'Cylinder SideA Firmware Header',
        locator: (d: CylinderDetailsPage) => d.cylinderSideAFirmwareHeader,
        translationKey: 'firmwareHeader',
      },
      {
        name: 'Cylinder SideA Type Header',
        locator: (d: CylinderDetailsPage) => d.cylinderSideATypeHeader,
        translationKey: 'typeHeader',
      },
      {
        name: 'Cylinder SideB Length Header',
        locator: (d: CylinderDetailsPage) => d.cylinderSideBLengthHeader,
        translationKey: 'lengthHeader',
      },
      {
        name: 'Cylinder Electronic Type',
        locator: (d: CylinderDetailsPage) => d.cylinderSideATypeText,
        translationKey: 'typeElectronic',
      },
      {
        name: 'Cylinder Mechanic Type',
        locator: (d: CylinderDetailsPage) => d.cylinderSideBTypeText,
        translationKey: 'typeMechanic',
      },
      { name: 'Edit Button', locator: (d: CylinderDetailsPage) => d.editButton, translationKey: 'editButton' },
      { name: 'Information Tab', locator: (d: CylinderDetailsPage) => d.informationTab, translationKey: 'information' },
    ]

    runTranslationTests(FIELDS_TO_CHECK, TRANSLATIONS, async cylinderDetails => {
      // Double Electronic Mechanical Cylinder
      await cylinderDetails.mockGetCylinderAPI(
        cylinderFactory
          .plugA('ELECTRONIC' as CylinderType, 'domainName', 'groupName', '21.1.1')
          .plugB('MECHANICAL' as CylinderType, 'domainName')
          .build()
      )
    })
  })
})
