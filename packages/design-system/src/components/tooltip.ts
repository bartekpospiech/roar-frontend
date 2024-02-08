import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Tooltip: Dict = defineStyleConfig({
  baseStyle: {
    bg: '#3D3D3D',
    color: 'white',
    borderRadius: 'md',
    fontWeight: '400',
    shadow: 'md',
  },
  sizes: {
    sm: {
      fontSize: 'xs',
      px: 2,
      py: 1,
      maxW: 240,
    },
    md: {
      fontSize: 'sm',
      px: 3,
      py: 1,
    },
    lg: {
      fontSize: 'md',
      px: 4,
      py: 2,
    },
  },
  defaultProps: {
    size: 'md',
  },
})
