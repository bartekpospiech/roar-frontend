import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup } from '@roar/ui'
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
        <Checkbox {...getTypeCheckboxProps({ value: 'DYNAMIC' })} label={t('dynamic', { ns: 'keys' })} />
        <Checkbox {...getTypeCheckboxProps({ value: 'QUARTZ' })} label={t('quartz', { ns: 'keys' })} />
      </Flex>

      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox {...getStatusCheckboxProps({ value: 'IN_STOCK' })} label={t('in_stock', { ns: 'keys' })} />
        <Checkbox {...getStatusCheckboxProps({ value: 'LOST' })} label={t('lost', { ns: 'keys' })} />
        <Checkbox {...getStatusCheckboxProps({ value: 'BROKEN' })} label={t('broken', { ns: 'keys' })} />
        <Checkbox {...getStatusCheckboxProps({ value: 'HANDED_OUT' })} label={t('handed_out', { ns: 'keys' })} />
      </Flex>
      <Button alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
