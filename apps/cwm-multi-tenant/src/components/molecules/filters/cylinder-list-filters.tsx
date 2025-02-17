import { useTranslation } from '@roar/locales'
import { Checkbox, Flex, Text, useCheckboxGroup } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useEffect } from 'react'

type CylinderListFiltersProps = {
  type?: string[]
  status?: string[]
  setStatus: (value: string[]) => void
  setType: (value: string[]) => void
}

export const CylinderListFilters = ({ status = [], type = [], setStatus, setType }: CylinderListFiltersProps) => {
  const { t } = useTranslation(['cylinders', 'translation'])
  const { setValue: setValueStatus, getCheckboxProps: getStatusCheckboxProps } = useCheckboxGroup({
    defaultValue: status,
    onChange: value => {
      setStatus(value as string[])
    },
  })

  const { setValue: setValueType, getCheckboxProps: getTypeCheckboxProps } = useCheckboxGroup({
    defaultValue: type,
    onChange: value => {
      setType(value as string[])
    },
  })

  useEffect(() => {
    setValueStatus(status)
    setValueType(type)
  }, [status, setValueStatus, setValueType, type])

  const handleClearFilters = () => {
    setStatus([])
    setType([])
  }

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2}>
        {t('cylinder_type', { ns: 'cylinders' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox
          {...getTypeCheckboxProps({ value: 'ELECTRONIC' })}
          label={<Text color="blackAlpha.800">{t('Electronic', { ns: 'cylinders' })}</Text>}
        />
        <Checkbox
          {...getTypeCheckboxProps({ value: 'MECHANICAL' })}
          label={<Text color="blackAlpha.800">{t('Mechanical', { ns: 'cylinders' })}</Text>}
        />
      </Flex>

      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'cylinders' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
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
