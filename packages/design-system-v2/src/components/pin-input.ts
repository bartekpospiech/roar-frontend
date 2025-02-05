import { defineRecipe } from '@chakra-ui-v3/react'

export const pinInputRecipe = defineRecipe({
  base: {
    _disabled: {
      opacity: 0.7,
      cursor: 'not-allowed',
      pointerEvents: 'none',
      bgColor: '{colors.blackAlpha.100}',
    },
  },
  variants: {
    variant: {
      outline: {
        borderRadius: 'base',
        bg: '{colors.blackAlpha.100}',
        borderColor: '{colors.blackAlpha.600}',
        _placeholder: { color: '{colors.blackAlpha.700}' },
        _hover: { bg: '{colors.blackAlpha.100}', borderColor: '{colors.blackAlpha.600}' },
        _focus: { bg: '{colors.blackAlpha.100}', borderColor: '#00A0D0' },
        _invalid: {
          borderColor: 'error',
          boxShadow: 'none',
        },
      },
      filled: {
        bg: '{colors.blackAlpha.300}',
        borderColor: '{colors.blackAlpha.500}',
        _placeholder: { color: '{colors.blackAlpha.600}' },
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
  },
})
