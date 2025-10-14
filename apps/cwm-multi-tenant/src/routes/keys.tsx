import { KeyResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { keySearchOptions } from '@roar/utils'
import { createFileRoute } from '@tanstack/react-router'
import { useAtomValue } from 'jotai'
import { useMemo } from 'react'

import { EmptyState, KeyListFilters, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useKeys } from '@/hooks'
import { searchFormState } from '@/store'
import {
  keyKeyHolderColumn,
  keyMarkingColumn,
  keyNameColumn,
  keyPendingUpdateColumn,
  keyStatusColumn,
  keyTypeColumn,
} from '@/utils'
import { keyListParamsSchema } from '@/utils/table-hooks/key-list-params'
import { useKeysTable } from '@/utils/table-hooks/use-keys-table'

const KeyList = () => {
  const searchForm = useAtomValue(searchFormState)
  const { t } = useTranslation('keys')
  const { open, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<KeyResult>[]>(
    () =>
      [
        keyTypeColumn,
        keyMarkingColumn,
        keyNameColumn,
        keyStatusColumn,
        keyKeyHolderColumn,
        keyPendingUpdateColumn,
      ] as ColumnDef<KeyResult>[],
    [t]
  )

  const { page, pageSize, sortBy, sortOrder, setTableState } = useKeysTable()

  const { data, count, isPending } = useKeys()

  const searchFormOptions = {
    options: keySearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  const sortingState = [{ id: sortBy.toLowerCase(), desc: sortOrder === 'DESC' }]

  const columnIdToSortKey = (id: string) => {
    switch (id) {
      case 'marking':
        return 'MARKING'
      case 'name':
        return 'NAME'
      case 'status':
        return 'STATUS'
      case 'assigned':
        return 'HANDED_OUT'
    }
  }

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: 'key list', link: 'keys' }]} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('keys_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <SearchForm options={searchFormOptions.options} onFilterClick={onOpen} isDropdown isIcon isFilter />
          <Box mt={4}>
            {data?.keys.length === 0 ? (
              <EmptyState
                title={t('empty_state.title')}
                description={t('empty_state.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                sorting={sortingState}
                onSortingChange={sorting => {
                  if (sorting.length !== 0) {
                    const [{ id, desc }] = sorting
                    setTableState({ sortBy: columnIdToSortKey(id), sortOrder: desc ? 'DESC' : 'ASC' })
                  }
                }}
                data={data?.keys || []}
                defaultSortBy="marking"
                columns={keysColumns}
                page={page}
                count={count}
                pageSize={pageSize}
                limit={pageSize.toString()}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={limit => setTableState({ pageSize: limit })}
                onPageChange={e => setTableState({ page: 'page' in e ? e.page : page })}
                path="/keys/"
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
        <KeyListFilters />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/keys')({
  component: KeyList,
  validateSearch: search => keyListParamsSchema.parse(search),
})
