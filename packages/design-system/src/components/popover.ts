import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Popover: Dict = defineStyleConfig({
  baseStyle: {
    content: defineStyle({
      marginTop: 16,
    }),
  },
  sizes: {
    md: {
      content: {
        width: '400px'
      },
    },
    sm: {
      content: {
        width: '266px'
      },
    }
  },
  defaultProps: {
    size: 'md',
  },
})
