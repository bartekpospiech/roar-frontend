import { KeyDynamicIcon, KeyNormalIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  AccordionItem,
  AccordionItemContent,
  AccordionItemTrigger,
  AccordionRoot,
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

import { accessKeysDummy } from './key-access-keys-dummy'

export const KeyAccessesTab = () => {
  const { t } = useTranslation('cylinders')
  const { open, onOpen, onClose } = useDisclosure()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keyAccessesColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'Type',
        cell: ({ getValue }) => (
          <IconButton
            aria-label={getValue()}
            bg="{colors.brand.100}"
            size="sm"
            variant="plain"
            rounded="full"
            position="static"
            icon={getValue() === 'DYNAMIC' ? <KeyDynamicIcon color="brand.800" /> : <KeyNormalIcon color="brand.800" />}
          />
        ),
        enableSorting: false,
        size: 12,
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'Name',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm" fontWeight="bold">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('key_holder'),
        accessorFn: row => (row.assignedTo ? `${row.assignedTo?.firstName} ${row.assignedTo?.lastName}` : ''),
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
    ],
    [t]
  )
  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })
  const [type, setType] = useControllableState<string[]>({
    defaultValue: [],
  })
  return (
    <Stack gap={6} w="full" my={6} alignItems="stretch">
      <Flex justifyContent="space-between" alignItems="center" mb={3}>
        <Heading as="h3" fontSize="lg">
          {t('accesses')}
        </Heading>
        <Flex gap={4}>
          <Button fontWeight="normal" variant="solid" size="sm" px={4} py={5}>
            {t('change_authorizations')}
          </Button>
          <Button fontWeight="normal" variant="outline" size="sm" px={4} py={5}>
            {t('Update key')} <KeyDynamicIcon flexShrink={0} />
          </Button>
        </Flex>
      </Flex>
      <Flex gap={4}>
        <Text fontSize="sm">
          {t('Currently cylinders that this key can open are displayed. Click change authorizations to edit accesses')}
        </Text>
        <Tooltip showArrow content={t('accesses_tab_tooltip')} placement="bottom-start">
          <Box w="20px" h="20px" borderRadius="full" bg="primary.light" cursor="pointer">
            <Text textAlign="center" fontSize="xs" color="white">
              ?
            </Text>
          </Box>
        </Tooltip>
      </Flex>
      <AccordionRoot collapsible borderLeft="4px solid #FDD98C" borderTopLeftRadius="4" borderBottomLeftRadius="4">
        <AccordionItem>
          <AccordionItemTrigger>
            <Text fontWeight="bold" color="primary.default">
              {t('Pending authorization updates')}
            </Text>
          </AccordionItemTrigger>
          <AccordionItemContent>
            <Stack bg="white">
              <NotFound title={t('no_access_profiles')} />
            </Stack>
          </AccordionItemContent>
        </AccordionItem>
      </AccordionRoot>
      <AccordionRoot collapsible>
        <AccordionItem>
          <AccordionItemTrigger>
            <Text fontWeight="bold" color="primary.default">
              {t('Accessible cylinders')}
            </Text>
          </AccordionItemTrigger>
          <AccordionItemContent>
            <Stack bg="white">
              {Array.isArray(accessKeysDummy) && accessKeysDummy.length > 0 ? (
                <>
                  <Text my={4}>{t('Cylinders that this key can open')}</Text>
                  <Box w="75%">
                    <SearchForm
                      options={[
                        { label: 'Name', id: 'name', value: 'name' },
                        { label: 'Marking', id: 'marking', value: 'marking' },
                      ]}
                      onFilterClick={onOpen}
                      isDropdown
                      isIcon
                      isFilter
                    />
                  </Box>
                  <Table
                    data={accessKeysDummy}
                    defaultSortBy="marking"
                    columns={keyAccessesColumns}
                    page={1}
                    count={3}
                    pageSize={10}
                    limit="10"
                    isCustomize={false}
                  />
                  <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
                    <KeyListFilters status={status} type={type} setStatus={setStatus} setType={setType} />
                  </Drawer>
                </>
              ) : (
                <NotFound title={t('no_access_profiles')} />
              )}
            </Stack>
          </AccordionItemContent>
        </AccordionItem>
      </AccordionRoot>
    </Stack>
  )
}
