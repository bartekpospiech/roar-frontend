import { defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Tabs: Dict = defineStyle({
  variants: {
    line: {
      tab: {
        color: 'blackAlpha.700',
        _selected: {
          color: 'primary.default',
          borderBottomWidth: '3px',
          mb: '-2px',
          borderColor: 'primary.light',
        },
        _active: {
          bgColor: 'white',
          color: 'primary.default',
        },
      },
      tablist: {
        borderBottom: '1px',
      },
      tabpanel: {
        w: 'full',
        py: 4,
      },
    },
  },
  sizes: {
    md: {
      tab: {
        padding: 4,
        _selected: {
          color: 'primary.default',
          borderBottomWidth: '3px',
        },
        _active: {
          bgColor: 'white',
          color: 'primary.default',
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
