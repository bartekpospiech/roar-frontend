import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup, UseCheckboxGroupProps } from '@roar/ui'
import { useEffect } from 'react'

import { useTableFilters } from '@/hooks'

type CylinderListFiltersProps = {
  status?: string[]
  setStatus: (value: string[]) => void
  onFilterChange: () => void
}

export const CylinderListFilters = ({ status = [], setStatus, onFilterChange }: CylinderListFiltersProps) => {
  const { t } = useTranslation()
  const { getItemProps: getStatusCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: status,
    onValueChange: (value: string[]) => {
      setStatus(value)
      onFilterChange()
    },
  })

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
        {t('status')}
      </Text>
      <hr />
      <Flex direction="column" gap={6} mt={4}>
        <Checkbox
          {...getStatusCheckboxProps({ value: 'INSTALLED' })}
          label={<Text color="blackAlpha.800">{t('installed')}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'IN_STOCK' })}
          label={<Text color="blackAlpha.800">{t('in_stock')}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'BROKEN' })}
          label={<Text color="blackAlpha.800">{t('broken')}</Text>}
        />
      </Flex>
      <Button size="md" variant="outline" alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters')}
      </Button>
    </Flex>
  )
}
