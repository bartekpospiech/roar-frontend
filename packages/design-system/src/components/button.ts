import { defineRecipe } from '@chakra-ui/react'

export const buttonRecipe = defineRecipe({
  base: {
    borderRadius: '4px',
    zIndex: 0,
  },
  variants: {
    size: {
      xs: { fontSize: 'xs', h: 6 },
      sm: { fontSize: 'sm', h: 8 },
      md: { fontSize: 'md', h: 10 },
      lg: { fontSize: 'md', h: 14 },
    },
    variant: {
      outline: {
        border: '1px solid {colors.primary.default}',
        color: '{colors.brand.600}',
        bg: '{colors.brand.100}',
        _disabled: {
          color: '{colors.blackAlpha.600}',
          bg: '{colors.blackAlpha.400}',
          opacity: 1,
          borderColor: '{colors.blackAlpha.600}',
        },
        _hover: {
          bg: 'white',
          color: '{colors.primary.light}',
          borderColor: '{colors.primary.light}',
          _disabled: {
            color: '{colors.blackAlpha.600}',
            bg: '{colors.blackAlpha.400}',
            opacity: 1,
            borderColor: '{colors.blackAlpha.600}',
          },
        },
        _checked: { bg: '{colors.blackAlpha.100}' },
        _active: { bg: '{colors.blackAlpha.100}' },
      },
      solid: {
        bg: '{colors.primary.default}',
        color: 'white',
        _disabled: { color: '{colors.blackAlpha.600}', bg: '{colors.blackAlpha.400}', opacity: 1 },
        _hover: {
          bg: '{colors.primary.light}',
          _disabled: { color: '{colors.blackAlpha.600}', bg: '{colors.blackAlpha.400}', opacity: 1 },
        },
        _active: { bg: '{colors.brand.700}' },
      },
      ghost: {
        bg: 'transparent',
        color: '{colors.brand.800}',
        px: 0,
        _hover: {
          bg: 'transparent',
        },
        _active: { bg: 'transparent' },
      },
      link: {
        bg: 'transparent',
        color: '{colors.blackAlpha.900}',
        textDecoration: 'underline',
        _hover: {
          color: '{colors.blackAlpha.700}',
        },
      },
      danger: {
        bg: 'red.800',
        color: 'white',
        _hover: { bg: 'red.700' },
      },
    },
  },
  defaultVariants: {
    variant: 'solid',
    size: 'lg',
  },
})
