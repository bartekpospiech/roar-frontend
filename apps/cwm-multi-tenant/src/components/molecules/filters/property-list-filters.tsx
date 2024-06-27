import { Button, Checkbox, Flex, Text } from '@roar/ui'

export const PropertyListFilters = () => {
  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2} mt={8}>
        Status
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        <Checkbox value="sm" label="In Stock" />
        <Checkbox value="md" label="Lost" />
        <Checkbox value="md" label="Broken" />
        <Checkbox value="md" label="Handed out" />
      </Flex>
      <Button alignSelf="flex-end" mt="auto">
        Clear filters
      </Button>
    </Flex>
  )
}
