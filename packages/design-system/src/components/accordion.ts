import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Accordion: Dict = defineStyleConfig({
  baseStyle: {
    container: {
      borderTop: 'none',
      borderBotton: 'none',
      bg: 'white',
    },
    button: {
      py: 4,
      px: 6,
      borderTop: 'none',
      borderBottom: '1px solid',
      borderColor: 'blackAlpha.300',
      _hover: {
        bg: 'brand.100',
      },
    },
    panel: {
      py: 4,
      bgColor: 'blackAlpha.100',
      borderTop: '1px solid',
      borderColor: 'blackAlpha.300',
    },
    icon: {
      color: 'primary.light',
    },
  },
})
