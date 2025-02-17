import { useTranslation } from '@roar/locales'
import { Checkbox, Flex, Text, useCheckboxGroup } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useEffect } from 'react'

type PropertyListFiltersProps = {
  status?: string[]
  setStatus: (value: string[]) => void
}
export const PropertyListFilters = ({ status = [], setStatus }: PropertyListFiltersProps) => {
  const { t } = useTranslation(['properties', 'translation'])
  const { setValue, getCheckboxProps } = useCheckboxGroup({
    defaultValue: status,
    onChange: value => {
      setStatus(value as string[])
    },
  })
  useEffect(() => {
    setValue(status)
  }, [status, setValue])

  const handleClearFilters = () => {
    setStatus([])
  }

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'properties' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox
          {...getCheckboxProps({ value: 'IN_STOCK' })}
          label={<Text color="blackAlpha.800">{t('in_stock', { ns: 'properties' })}</Text>}
        />
        <Checkbox
          {...getCheckboxProps({ value: 'LOST' })}
          label={<Text color="blackAlpha.800">{t('lost', { ns: 'properties' })}</Text>}
        />
        <Checkbox
          {...getCheckboxProps({ value: 'BROKEN' })}
          label={<Text color="blackAlpha.800">{t('broken', { ns: 'properties' })}</Text>}
        />
        <Checkbox
          {...getCheckboxProps({ value: 'HANDED_OUT' })}
          label={<Text color="blackAlpha.800">{t('handed_out', { ns: 'properties' })}</Text>}
        />
      </Flex>
      <Button alignSelf="flex-end" size="md" variant="outline" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
