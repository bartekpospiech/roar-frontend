import { Box, Button, Flex, Stack, StackDivider } from '@chakra-ui/react'

import { Text } from '../text/text'

type ToastProps = {
  title?: string
  description?: string
  close?: string
  onToastClose?: () => void
}

export const Toast = ({ title, description, close, onToastClose }: ToastProps): JSX.Element => (
  <Box as="section" pb={{ base: 12 }} px={{ base: 2, md: 4 }}>
    <Flex direction="row-reverse">
      <Box bg="white" width={{ base: 'full', sm: 'md' }} boxShadow="md" borderRadius="lg">
        <Stack direction="row" divider={<StackDivider />} spacing="0">
          <Box p={4}>
            <Stack spacing={1}>
              <Text fontSize="base" fontWeight="semibold" noOfLines={1}>
                {title}
              </Text>
              <Text fontSize="small" color="text.muted" noOfLines={3}>
                {description}
              </Text>
            </Stack>
          </Box>
          <Stack justify="center" align="center" minW={20} divider={<StackDivider />} spacing={0}>
            <Button variant="text" size="sm" onClick={onToastClose}>
              {close}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Flex>
  </Box>
)
