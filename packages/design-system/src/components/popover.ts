import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Popover: Dict = defineStyleConfig({
  sizes: {
    md: {
      content: {
        width: '400px',
      },
    },
    sm: {
      content: {
        width: '266px',
      },
    },
  },
  defaultProps: {
    size: 'md',
  },
})
