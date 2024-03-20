import { defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Tabs: Dict = defineStyle({
  variants: {
    line: {
      tab: {
        color: 'blackAlpha.800',
        _selected: {
          color: 'brand.600',
          borderBottomWidth: '4px',
          mb: '-4px',
        },
        _active: {
          bgColor: 'white',
          color: 'brand.600',
        },
      },
    },
  },
  sizes: {
    md: {
      tab: {
        padding: 4,
        fontSize: 'sm',
        minW: { base: 'auto', md: 140 },
        _selected: {
          color: 'brand.600',
          borderBottomWidth: '4px',
        },
        _active: {
          bgColor: 'white',
          color: 'brand.600',
        },
        _focus: {
          bgColor: 'transparent',
        },
        _hover: {
          cursor: 'pointer',
        },
      },
      tabpanel: {
        padding: 0,
      },
    },
  },
  defaultProps: {
    variant: 'line',
    size: 'md',
  },
})
