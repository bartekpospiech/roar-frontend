import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup, UseCheckboxGroupProps } from '@roar/ui'

import { useCylinderTable } from '@/utils/table-hooks/use-cylinders-table'

export const CylinderListFilters = () => {
  const { t } = useTranslation(['cylinders', 'translation'])

  const {
    data: { statuses },
    setStatusesFilter,
  } = useCylinderTable()

  const { getItemProps: getStatusCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: statuses,
    onValueChange: setStatusesFilter,
  })

  const handleClearFilters = () => setStatusesFilter([])

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" my={2}>
        {t('status', { ns: 'cylinders' })}
      </Text>
      <hr />
      <Flex direction="column" gap={6} mt={4}>
        <Checkbox
          {...getStatusCheckboxProps({ value: 'INSTALLED' })}
          label={<Text color="blackAlpha.800">{t('installed', { ns: 'cylinders' })}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'IN_STOCK' })}
          label={<Text color="blackAlpha.800">{t('in_stock', { ns: 'cylinders' })}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'BROKEN' })}
          label={<Text color="blackAlpha.800">{t('broken', { ns: 'cylinders' })}</Text>}
        />
      </Flex>
      <Button size="md" variant="outline" alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
