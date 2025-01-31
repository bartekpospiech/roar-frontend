import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Tag: Dict = defineStyleConfig({
  baseStyle: {
    container: defineStyle({
      border: '1px solid',
      borderColor: 'transparent',
      borderRadius: 'full',
    }),
    label: defineStyle({
      whiteSpace: 'normal',
      overflow: 'visible',
      textWrap: 'nowrap',
      textOverflow: 'clip',
    }),
    closeButton: defineStyle({
      fontSize: '20px',
      color: 'primary.light',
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
        color: 'brand.600',
        borderColor: 'brand.400',
      },
      label: {
        fontWeight: '400',
      },
    },
    solid: {
      container: {
        bg: 'brand.100',
        borderColor: 'brand.400',
      },
      label: {
        color: 'primary.default',
        fontWeight: '400',
      },
    },
    warning: {
      container: {
        bg: 'yellow.100',
        borderColor: 'yellow.300',
      },
      label: {
        color: 'blackAlpha.900',
        fontWeight: '400',
      },
    },
    danger: {
      container: {
        bg: 'red.100',
        borderColor: 'red.200',
      },
      label: {
        color: 'red.700',
        fontWeight: '400',
      },
    },
    error: {
      container: {
        bg: 'error',
        borderColor: 'error',
      },
      label: {
        color: 'white',
        fontWeight: '400',
      },
    },
    gray: {
      container: {
        bg: 'blackAlpha.100',
        borderColor: 'blackAlpha.300',
      },
      label: {
        color: 'blackAlpha.800',
        fontWeight: '400',
      },
    },
    success: {
      container: {
        bg: 'green.100',
        borderColor: 'green.400',
      },
      label: {
        color: 'success',
        fontWeight: '400',
      },
    },
  },
  defaultProps: {
    size: 'md',
  },
})
