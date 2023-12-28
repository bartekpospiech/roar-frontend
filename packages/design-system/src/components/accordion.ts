import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Accordion: Dict = defineStyleConfig({
  baseStyle: {
    container: {
      border: 'none',
    },
    button: {
      _hover: {
        bg: 'unset',
      },
    },
    icon: {
      color: 'blackAlpha.600',
    },
  },
})
