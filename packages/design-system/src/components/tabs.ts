import { defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Tabs: Dict = defineStyle({
  variants: {
    line: {
      tab: {
        color: 'blackAlpha.900',
        padding: 4,
        _selected: {
          color: 'brand.900',
          fontWeight: 'semibold',
          borderBottomWidth: '4px',
          borderColor: 'brand.900',
        },
      },
    },
  },
  defaultProps: {
    variant: 'line',
  },
})
