import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup } from '@roar/ui'
import { useEffect } from 'react'

type PropertyListFiltersProps = {
  status?: string[]
  setStatus: (value: string[]) => void
}
export const PropertyListFilters = ({ status = [], setStatus }: PropertyListFiltersProps) => {
  const { t } = useTranslation(['keys', 'translation'])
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
        {t('status', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox {...getCheckboxProps({ value: 'IN_STOCK' })} label={t('in_stock', { ns: 'keys' })} />
        <Checkbox {...getCheckboxProps({ value: 'LOST' })} label={t('lost', { ns: 'keys' })} />
        <Checkbox {...getCheckboxProps({ value: 'BROKEN' })} label={t('broken', { ns: 'keys' })} />
        <Checkbox {...getCheckboxProps({ value: 'HANDED_OUT' })} label={t('handed_out', { ns: 'keys' })} />
      </Flex>
      <Button alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
