import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup, UseCheckboxGroupProps } from '@roar/ui'
import { useEffect } from 'react'

import { useTableFilters } from '@/hooks'

type CylinderListFiltersProps = {
  status?: string[]
  setStatus: (value: string[]) => void
}

export const CylinderListFilters = ({ status = [], setStatus }: CylinderListFiltersProps) => {
  const { t } = useTranslation(['cylinders', 'translation'])
  const { setValue: setValueStatus, getItemProps: getStatusCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: status,
    onValueChange: (value: string[]) => {
      setStatus(value as string[])
    },
  })

  useEffect(() => {
    setValueStatus(status)
  }, [status, setValueStatus])

  const handleClearFilters = () => {
    setStatus([])
  }

  const { handleSearch } = useTableFilters({ status })

  useEffect(() => {
    handleSearch()
  }, [status])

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
