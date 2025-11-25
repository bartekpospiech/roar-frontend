import { keyholderListQuery, KeyHolderResult, PermissionLevel, systemSettingsQuery } from '@roar/api'
import { PlusIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  Box,
  Breadcrumb,
  Button,
  ColumnDef,
  Container,
  Drawer,
  Flex,
  Heading,
  Image,
  Table,
  useDisclosure,
} from '@roar/ui'
import {
  KeyholderColumn,
  keyholderFilterOptions,
  keyholderSearchOptions,
  validateSearchWithDeafults,
} from '@roar/utils'
import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate, useRouteContext } from '@tanstack/react-router'
import { useMemo } from 'react'

import { EmptyState, SearchForm, TableFilters } from '@/components'
import { basePath } from '@/constants'
import { useTableState, useTableStateProps } from '@/hooks'
import {
  keyholderCityColumn,
  keyholderCompanyColumn,
  keyholderDepartmentColumn,
  keyholderEmailColumn,
  keyholderFirstNameColumn,
  keyholderIdentifierColumn,
  keyholderLastNameColumn,
  keyholderLastRemoteUpdateColumn,
  keyholderLocationColumn,
  keyholderPhoneColumn,
  keyholderStreetColumn,
  keyholderZipCodeColumn,
  ProtectedComponent,
} from '@/utils'

const KeyholderList = () => {
  const { i18n, t } = useTranslation()
  const { open, onOpen, onClose } = useDisclosure()

  const navigate = useNavigate({ from: '/keyholders' })
  const { search, filter, params, setParams, setSearch, setFilter } = useTableState()
  const { data, isPending } = useQuery(keyholderListQuery({ search, filter, params }))
  const { data: permanentlyDeleteKeyHoldersEnabled } = useSuspenseQuery({
    ...systemSettingsQuery(),
    select: data => data.administrationSettings?.permanentlyDeleteKeyHoldersEnabled ?? true,
  })
  const { hasPermissions } = useRouteContext({
    from: '/_app/keyholders/',
    select: context => context.user,
  })
  const count = data?.headers['x-total-count'] ?? 0

  const { sorting, onSortingChange, page, pageSize, limit, setLimit, onPageChange } = useTableStateProps(
    params,
    setParams,
    { defaultSortBy: KeyholderColumn.IDENTIFIER }
  )

  const deactivatedFilterActive = filter.find(({ name }) => name === 'STATUS')?.values.includes('DEACTIVATED')
  const hasDeactivatePermissions = hasPermissions('KEY_HOLDER_DEACTIVATION', PermissionLevel.FULL)

  const keyholderColumns = useMemo<ColumnDef<KeyHolderResult>[]>(
    () =>
      [
        keyholderIdentifierColumn(t),
        keyholderFirstNameColumn(t),
        keyholderLastNameColumn(t),
        keyholderLastRemoteUpdateColumn(t),
        ...(!deactivatedFilterActive
          ? [
              keyholderCompanyColumn(t),
              keyholderDepartmentColumn(t),
              keyholderLocationColumn(t),
              keyholderStreetColumn(t),
              keyholderZipCodeColumn(t),
              keyholderCityColumn(t),
              keyholderPhoneColumn(t),
              keyholderEmailColumn(t),
            ]
          : []),
      ] as ColumnDef<KeyHolderResult>[],
    [i18n.language, deactivatedFilterActive]
  )

  const shouldHideSearchOption = (value: string) =>
    deactivatedFilterActive &&
    !([KeyholderColumn.IDENTIFIER, KeyholderColumn.FIRSTNAME, KeyholderColumn.LASTNAME] as string[]).includes(value)

  const searchFormOptions = keyholderSearchOptions(t).map(option => ({
    ...option,
    isHidden: shouldHideSearchOption(option.value),
  }))
  const filterOptions = permanentlyDeleteKeyHoldersEnabled && hasDeactivatePermissions ? keyholderFilterOptions(t) : []

  const filtersCount = filter.reduce((count, { values }) => count + values.length, 0)

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: t('home'), to: '/dashboard' }, { label: t('key_holders') }]} />
        <Flex alignItems="center" justifyContent="space-between">
          <Heading as="h1" fontSize="xl" mb={6} mt={4}>
            {t('key_holder_list')}
          </Heading>
          <ProtectedComponent requiredPermissions={['EMPLOYEE', PermissionLevel.FULL]}>
            <Button variant="outline" fontWeight={600} h="40px" mb="12px">
              <PlusIcon h="24px" w="24px" color="{colors.primary.light}" />
              {t('create_new')}
            </Button>
          </ProtectedComponent>
        </Flex>
        <Box bg="white" p={4} borderRadius="sm">
          <SearchForm
            optionsSchema={searchFormOptions}
            onFilterClick={onOpen}
            onSearchChange={setSearch}
            activeSearch={search}
            activeFiltersCount={filtersCount}
          />
          <Box mt={4}>
            {data?.keyHolders?.length === 0 ? (
              <EmptyState
                title={t('empty_state_properties.title')}
                description={t('empty_state_keyholders.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                sorting={sorting}
                onSortingChange={onSortingChange}
                data={data?.keyHolders || []}
                columns={keyholderColumns}
                page={page}
                count={count}
                pageSize={pageSize}
                limit={limit}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={!deactivatedFilterActive}
                setLimit={setLimit}
                onPageChange={onPageChange}
                onRowClick={uuid => navigate({ to: '/keyholders/$uuid', params: { uuid } })}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="keyholder_filters">
        <TableFilters options={filterOptions} onFilterChange={setFilter} activeFilter={filter} />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/_app/keyholders/')({
  validateSearch: validateSearchWithDeafults({
    search: [],
    filter: [],
    params: {
      page: 1,
      pageSize: 10,
      sortOrder: 'DESC',
      sortBy: KeyholderColumn.IDENTIFIER,
    },
  }),
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('KEY', PermissionLevel.LIST)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loaderDeps: ({ search: { search, filter, params } }) => ({ search, filter, params }),
  component: KeyholderList,
})
