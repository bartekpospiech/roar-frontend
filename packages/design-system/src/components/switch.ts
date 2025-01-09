import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Switch: Dict = defineStyleConfig({
  baseStyle: {
    track: {
      padding: 1,
      bg: 'blackAlpha.400',
      _checked: {
        bg: 'primary.light',
      },
    },
    thumb: {
      boxShadow: '0px 2px 8px rgba(26, 26, 26, 0.12)',
    },
  },
  sizes: {
    lg: {
      thumb: {
        _checked: {
          _before: {
            content: '""',
            bg: 'transparent',
            position: 'absolute',
            right: '8px',
            top: '6px',
            width: '4px',
            borderBottom: '3px solid',
            borderRight: '3px solid',
            borderColor: 'primary.light',
            transform: 'rotate(45deg)',
            height: '7px',
          },
        },
      },
    },
  },
  defaultProps: {
    size: 'lg',
  },
})
