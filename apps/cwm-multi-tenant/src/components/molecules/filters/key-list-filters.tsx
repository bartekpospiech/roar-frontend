import { useTranslation } from '@roar/locales'
import { Checkbox, Flex, Text, useCheckboxGroup } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useEffect } from 'react'

type KeyListFiltersProps = {
  type?: string[]
  status?: string[]
  setStatus: (value: string[]) => void
  setType: (value: string[]) => void
}

export const KeyListFilters = ({ status = [], type = [], setStatus, setType }: KeyListFiltersProps) => {
  const { t } = useTranslation(['keys', 'translation'])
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
        {t('key_type', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox
          {...getTypeCheckboxProps({ value: 'DYNAMIC' })}
          label={<Text color="blackAlpha.800">{t('dynamic', { ns: 'keys' })}</Text>}
        />
        <Checkbox
          {...getTypeCheckboxProps({ value: 'QUARTZ' })}
          label={<Text color="blackAlpha.800">{t('quartz', { ns: 'keys' })}</Text>}
        />
      </Flex>

      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox
          {...getStatusCheckboxProps({ value: 'IN_STOCK' })}
          label={<Text color="blackAlpha.800">{t('in_stock', { ns: 'keys' })}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'LOST' })}
          label={<Text color="blackAlpha.800">{t('lost', { ns: 'keys' })}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'BROKEN' })}
          label={<Text color="blackAlpha.800">{t('broken', { ns: 'keys' })}</Text>}
        />
        <Checkbox
          {...getStatusCheckboxProps({ value: 'HANDED_OUT' })}
          label={<Text color="blackAlpha.800">{t('handed_out', { ns: 'keys' })}</Text>}
        />
      </Flex>
      <Button size="md" variant="outline" alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
