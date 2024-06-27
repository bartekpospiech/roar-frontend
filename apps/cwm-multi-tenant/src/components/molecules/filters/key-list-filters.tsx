import { Button, Checkbox, Flex, Text, useCheckboxGroup } from '@roar/ui'

type KeyListFiltersProps = {
  type?: string[]
  status?: string[]
  setStatus: (value: string[]) => void
  setType: (value: string[]) => void
}

export const KeyListFilters = ({ status, type, setStatus, setType }: KeyListFiltersProps) => {
  const { getCheckboxProps: getStatusCheckboxProps } = useCheckboxGroup({
    defaultValue: status,
    onChange: value => {
      setStatus(value as string[])
    },
  })

  const { getCheckboxProps: getTypeCheckboxProps } = useCheckboxGroup({
    defaultValue: type,
    onChange: value => {
      setType(value as string[])
    },
  })

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2}>
        Key type
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox {...getTypeCheckboxProps({ value: 'DYNAMIC' })} label="Dynamic" />
        <Checkbox {...getTypeCheckboxProps({ value: 'QUARTZ' })} label="Quartz" />
      </Flex>

      <Text fontSize="md" mb={2} mt={8}>
        Status
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox {...getStatusCheckboxProps({ value: 'IN_STOCK' })} label="In Stock" />
        <Checkbox {...getStatusCheckboxProps({ value: 'LOST' })} label="Lost" />
        <Checkbox {...getStatusCheckboxProps({ value: 'BROKEN' })} label="Broken" />
        <Checkbox {...getStatusCheckboxProps({ value: 'HANDED_OUT' })} label="Handed out" />
      </Flex>
      <Button alignSelf="flex-end" mt="auto">
        Clear filters
      </Button>
    </Flex>
  )
}
