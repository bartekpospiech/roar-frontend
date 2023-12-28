import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Button: Dict = defineStyleConfig({
  baseStyle: {
    fontWeight: 'semibold',
    borderRadius: 'md',
  },
  sizes: {
    sm: { fontSize: 'sm', px: 4, py: 3 },
    md: { fontSize: 'md' },
    lg: { fontSize: 'md', px: 6, py: 4, minW: '140px', minH: '48px' },
  },
  variants: {
    outline: {
      border: '1px solid',
      borderColor: 'brand.800',
      color: 'brand.800',
      bg: 'white',
      _hover: {
        bg: 'blackAlpha.100',
      },
      _checked: { bg: 'blackAlpha.100' },
      _active: { bg: 'blackAlpha.100' },
    },
    solid: {
      bg: 'brand.800',
      color: 'white',
      _hover: {
        bg: 'brand.700',
        _disabled: { bg: 'brand.600' },
      },
      _active: { bg: 'brand.700' },
    },
    ghost: {
      bg: 'transparent',
      color: 'brand.800',
      _hover: {
        bg: 'transparent',
      },
      _active: { bg: 'transparent' },
    },
    link: {
      bg: 'transparent',
      color: 'blackAlpha.900',
      textDecoration: 'underline',
      _hover: {
        color: 'blackAlpha.700',
      },
    },
  },
  defaultProps: {
    variant: 'solid',
    size: 'lg',
  },
})
