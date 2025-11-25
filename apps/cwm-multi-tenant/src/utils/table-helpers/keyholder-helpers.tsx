import { systemSettingsQuery } from '@roar/api'
import i18n from '@roar/locales/src/i18n'
import { Text } from '@roar/ui'
import { formatUTCDateWithTimeZone, KeyholderColumn } from '@roar/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'

import { languageAtom } from '@/store'

export const keyholderIdentifierColumn = (t: typeof i18n.t) => ({
  header: t('identifier'),
  accessorKey: 'identifier',
  id: KeyholderColumn.IDENTIFIER,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
})

export const keyholderFirstNameColumn = (t: typeof i18n.t) => ({
  header: t('first_name'),
  accessorKey: 'firstName',
  id: KeyholderColumn.FIRSTNAME,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
})

export const keyholderLastNameColumn = (t: typeof i18n.t) => ({
  header: t('last_name'),
  accessorKey: 'surname',
  id: KeyholderColumn.LASTNAME,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
})

export const keyholderLastRemoteUpdateColumn = (t: typeof i18n.t) => ({
  header: t('last_remote_update'),
  accessorKey: 'lastRemoteUpdateDateTime',
  id: KeyholderColumn.LASTREMOTEUPDATEDATETIME,
  cell: ({ getValue }: { getValue: () => string }) => {
    const language = useAtomValue(languageAtom)
    const { data: systemTimeZone } = useSuspenseQuery({
      ...systemSettingsQuery(),
      select: data => data.generalSettings?.systemBaseTimeZone,
    })

    return (
      <Text lineClamp={1} fontSize="sm" minWidth="max-content">
        {formatUTCDateWithTimeZone(language, systemTimeZone ?? 'UTC', getValue())}
      </Text>
    )
  },
})

export const keyholderCompanyColumn = (t: typeof i18n.t) => ({
  header: t('company'),
  accessorKey: 'company',
  id: KeyholderColumn.COMPANY,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderDepartmentColumn = (t: typeof i18n.t) => ({
  header: t('department'),
  accessorKey: 'department',
  id: KeyholderColumn.DEPARTMENT,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderLocationColumn = (t: typeof i18n.t) => ({
  header: t('location'),
  accessorKey: 'location',
  id: KeyholderColumn.LOCATION,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderStreetColumn = (t: typeof i18n.t) => ({
  header: t('street'),
  accessorKey: 'address.street',
  id: KeyholderColumn.STREET,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderZipCodeColumn = (t: typeof i18n.t) => ({
  header: t('zip_code'),
  accessorKey: 'address.zipCode',
  id: KeyholderColumn.ZIP_CODE,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderCityColumn = (t: typeof i18n.t) => ({
  header: t('city'),
  accessorKey: 'address.city',
  id: KeyholderColumn.CITY,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderPhoneColumn = (t: typeof i18n.t) => ({
  header: t('phone'),
  accessorKey: 'phone',
  id: KeyholderColumn.PHONE,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})

export const keyholderEmailColumn = (t: typeof i18n.t) => ({
  header: t('email'),
  accessorKey: 'email',
  id: KeyholderColumn.EMAIL,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" minWidth="max-content">
      {getValue()}
    </Text>
  ),
  enableSorting: false,
  meta: {
    optional: true,
  },
})
