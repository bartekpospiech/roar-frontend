import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Button: Dict = defineStyleConfig({
  baseStyle: {
    borderRadius: 'base',
  },
  sizes: {
    xs: { fontSize: 'xs', h: 6 },
    sm: { fontSize: 'sm', h: 8 },
    md: { fontSize: 'md', h: 10 },
    lg: { fontSize: 'md', h: 14 },
  },
  variants: {
    outline: {
      border: '1px solid',
      borderColor: 'primary.default',
      color: 'primary.default',
      bg: 'brand.100',
      _disabled: { color: 'blackAlpha.600', bg: 'blackAlpha.400', opacity: 1, borderColor: 'blackAlpha.600' },
      _hover: {
        bg: 'white',
        color: 'primary.light',
        borderColor: 'primary.light',
        _disabled: { color: 'blackAlpha.600', bg: 'blackAlpha.400', opacity: 1, borderColor: 'blackAlpha.600' },
      },
      _checked: { bg: 'blackAlpha.100' },
      _active: { bg: 'blackAlpha.100' },
    },
    solid: {
      bg: 'primary.default',
      color: 'white',
      _disabled: { color: 'blackAlpha.600', bg: 'blackAlpha.400', opacity: 1 },
      _hover: {
        bg: 'primary.light',
        _disabled: { color: 'blackAlpha.600', bg: 'blackAlpha.400', opacity: 1 },
      },
      _active: { bg: 'brand.700' },
    },
    ghost: {
      bg: 'transparent',
      color: 'brand.800',
      px: 0,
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
