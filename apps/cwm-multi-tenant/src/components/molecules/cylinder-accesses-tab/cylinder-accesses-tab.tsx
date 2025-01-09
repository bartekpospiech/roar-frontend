import { KeyDynamic, KeyNormal } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  Accordion,
  AccordionItem,
  Box,
  Button,
  ColumnDef,
  Drawer,
  Flex,
  Heading,
  IconButton,
  Stack,
  Table,
  Text,
  Tooltip,
  useControllableState,
  useDisclosure,
} from '@roar/ui'
import { useMemo } from 'react'

import { KeyListFilters, NotFound, SearchForm } from '@/components'
import { keysState, tagsKeysState } from '@/store'

import { accessKeysDummy } from './cylinder-access-keys-dummy'

export const CylinderAccessesTab = () => {
  const { t } = useTranslation('keys')
  const { isOpen, onOpen, onClose } = useDisclosure()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keysColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'Type',
        cell: ({ getValue }) => (
          <IconButton
            aria-label={getValue() as string}
            bg="brand.100"
            size="sm"
            variant="round"
            position="static"
            isRound
            icon={getValue() === 'DYNAMIC' ? <KeyDynamic color="brand.800" /> : <KeyNormal color="brand.800" />}
          />
        ),
        enableSorting: false,
      },
      {
        header: 'Name',
        accessorKey: 'name',
        id: 'Name',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Marking',
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontSize="sm" fontWeight="bold">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('key_holder'),
        accessorFn: row => (row.assignedTo ? `${row.assignedTo?.firstName} ${row.assignedTo?.lastName}` : ''),
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
    ],
    []
  )
  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })
  const [type, setType] = useControllableState<string[]>({
    defaultValue: [],
  })
  return (
    <Stack spacing={6} w="full" my={6} alignItems="stretch">
      <Flex justifyContent="space-between" alignItems="center" mb={3}>
        <Heading as="h3" size="md">
          Accesses
        </Heading>
        <Button fontWeight="normal" variant="solid" size="sm" px={4} py={5}>
          Change authorizations
        </Button>
      </Flex>

      <Flex gap={4}>
        <Text size="sm">
          Currently keys that can open this cylinder are displayed. Click change authorizations to edit accesses
        </Text>
        <Tooltip
          hasArrow
          label="Keys that can open the cylinder  are authorised in both the key access list and the cylinder access list"
          placement="bottom-start"
        >
          <Box w="20px" h="20px" borderRadius="full" bg="primary.light" cursor="pointer">
            <Text textAlign="center" fontSize="xs" color="white">
              ?
            </Text>
          </Box>
        </Tooltip>
      </Flex>
      <Accordion allowToggle defaultIndex={[0]}>
        <AccordionItem title="Actual accesses">
          <Stack bg="white">
            {Array.isArray(accessKeysDummy) && accessKeysDummy.length > 0 ? (
              <>
                <Text my={4}>Keys that can open this cylinder</Text>
                <Box w="75%">
                  <SearchForm
                    searchFormState={keysState}
                    tagsState={tagsKeysState}
                    options={[
                      { label: 'Name', id: 'name', value: 'name' },
                      { label: 'Marking', id: 'marking', value: 'marking' },
                    ]}
                    optionsFilter={[{ label: 'Type', id: 'type', value: 'type' }]}
                    onFilterClick={onOpen}
                    isDropdown
                    isIcon
                    isFilter
                  />
                </Box>
                <Table
                  data={accessKeysDummy}
                  columns={keysColumns}
                  page={1}
                  count={3}
                  pageSize={10}
                  limit="10"
                  isCustomize={false}
                />
                <Drawer header={t('filter')} isOpen={isOpen} onClose={onClose} id="key_filters">
                  <KeyListFilters status={status} type={type} setStatus={setStatus} setType={setType} />
                </Drawer>
              </>
            ) : (
              <NotFound title="property_details.no_keys" />
            )}
          </Stack>
        </AccordionItem>
      </Accordion>
    </Stack>
  )
}
