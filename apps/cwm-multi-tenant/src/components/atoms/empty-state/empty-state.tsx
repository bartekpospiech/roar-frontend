import { Flex, Text } from '@roar/ui'

type EmptyStateProps = {
  title: string
  description: string
  image: React.JSX.Element
  action?: React.JSX.Element
}

export const EmptyState = ({ title, description, image, action }: EmptyStateProps) => {
  return (
    <Flex direction="column" align="center" justify="center" h="full">
      {image}
      <Text fontSize="xl" mt={4} textAlign="center" fontWeight="bold">
        {title}
      </Text>
      <Text fontSize="md" mt={2} textAlign="center" color="blackAlpha.600">
        {description}
      </Text>
      {action}
    </Flex>
  )
}
