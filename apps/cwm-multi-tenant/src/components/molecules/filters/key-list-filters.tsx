import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup, UseCheckboxGroupProps } from '@roar/ui'

import { KeyListParams } from '@/utils/table-hooks/key-list-params'
import { useKeysTable } from '@/utils/table-hooks/use-keys-table'

const typeCheckboxes = [
  { value: 'DYNAMIC', label: 'dynamic' },
  { value: 'QUARTZ', label: 'quartz' },
]

const statusCheckboxes = [
  { value: 'IN_STOCK', label: 'in_stock' },
  { value: 'LOST', label: 'lost' },
  { value: 'BROKEN', label: 'broken' },
  { value: 'HANDED_OUT', label: 'handed_out' },
]

export const KeyListFilters = () => {
  const { t } = useTranslation(['keys', 'translation'])

  const {
    searchData: { statuses, types },
    setTableState,
  } = useKeysTable()

  const { getItemProps: getStatusCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: statuses,
    onValueChange: (value: KeyListParams['statuses']) => setTableState({ statuses: value }),
  })

  const { getItemProps: getTypeCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: types,
    onValueChange: (value: KeyListParams['types']) => setTableState({ types: value }),
  })

  const handleClearFilters = () => setTableState({ statuses: [], types: [] })

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2}>
        {t('key_type', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        {typeCheckboxes.map(checkbox => (
          <Checkbox
            key={crypto.randomUUID()}
            {...getTypeCheckboxProps({ value: checkbox.value })}
            label={<Text color="blackAlpha.800">{t(checkbox.label.toLowerCase(), { ns: 'keys' })}</Text>}
          />
        ))}
      </Flex>

      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        {statusCheckboxes.map(checkbox => (
          <Checkbox
            key={crypto.randomUUID()}
            {...getStatusCheckboxProps({ value: checkbox.value })}
            label={<Text color="blackAlpha.800">{t(checkbox.label.toLowerCase(), { ns: 'keys' })}</Text>}
          />
        ))}
      </Flex>
      <Button size="md" variant="outline" alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
