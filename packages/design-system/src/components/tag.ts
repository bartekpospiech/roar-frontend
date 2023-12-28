import { defineStyleConfig, defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Tag: Dict = defineStyleConfig({
  baseStyle: {
    container: defineStyle({
      border: '1px solid',
      borderRadius: 'full',
    }),
    closeButton: defineStyle({
      bg: 'brand.600',
      fontSize: 'sm',
      color: 'white',
      borderRadius: '50%',
      opacity: '1',
    }),
  },
  sizes: {
    sm: { fontSize: 'sm', container: { px: 2, py: 1 } },
    md: { fontSize: 'sm', container: { px: 4, py: '6px' } },
    lg: { fontSize: 'base', container: { px: 6, py: 2 } },
  },
  variants: {
    subtle: {
      container: {
        bg: 'brand.100',
        color: 'brand.800',
        borderColor: 'brand.300',
      },
    },
    solid: {
      container: {
        bg: 'brand.800',
        color: 'white',
        borderColor: 'brand.300',
      },
    },
  },
  defaultProps: {
    size: 'md',
  },
})
