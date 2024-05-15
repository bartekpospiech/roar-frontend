import { defineStyleConfig } from '@chakra-ui/react'
import { colorStatus } from '@roar/utils'

type Dict = Record<string, unknown>

export const Alert: Dict = defineStyleConfig({
  baseStyle: ({ status }) => ({
    container: {
      p: 3,
      borderRadius: 'md',
      bgColor: 'white',
      maxW: 'md',
      w: 'md',
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.1)',
    },
    title: {
      fontWeight: '700',
      color: 'blackAlpha.700',
      fontSize: 16,
      lineHeight: 2,
    },
    description: {
      color: 'blackAlpha.600',
      fontSize: 13,
    },
    icon: {
      color: colorStatus(status),
      mt: 1,
      ml: 1,
    },
  }),
})
