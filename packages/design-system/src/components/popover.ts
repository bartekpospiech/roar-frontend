import { defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Popover: Dict = defineStyle({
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
  variants: {
    base: {
      content: {
        bg: 'white',
      },
    },
    dark: {
      content: {
        bg: 'blackAlpha.900',
      },
      arrow: {
        bg: 'blackAlpha.900!important',
      },
    },
  },
  defaultProps: {
    size: 'md',
  },
})
