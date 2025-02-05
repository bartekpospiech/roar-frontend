import { defineRecipe } from '@chakra-ui-v3/react'

export const inputRecipe = defineRecipe({
  base: {
    borderRadius: 'base',
    borderWidth: '1px',
  },
  variants: {
    variant: {
      filled: {
        bg: '{colors.blackAlpha.100}',
        borderColor: '{colors.blackAlpha.500}',
        _placeholder: { color: '{colors.blackAlpha.800}' },
        _focus: { borderColor: '{colors.blackAlpha.500}' },
        _hover: { bg: '{colors.blackAlpha.100}' },
      },
      outline: {
        borderRadius: 'base',
        bg: '{colors.blackAlpha.100}',
        borderColor: '{colors.blackAlpha.600}',
        _placeholder: { color: '{colors.blackAlpha.700}', fontSize: 'sm' },
        _hover: { bg: '{colors.blackAlpha.100}', borderColor: '{colors.blackAlpha.600}' },
        _focus: { bg: '{colors.blackAlpha.100}', borderColor: '#00A0D0' },
        _invalid: {
          borderColor: 'error',
          boxShadow: 'none',
        },
      },
    },
    size: {
      sm: { field: { fontSize: 'sm' } },
      md: { field: { fontSize: 'md' } },
      lg: { field: { fontSize: 'md', px: 6, py: 4 } },
    },
  },
  defaultVariants: {
    variant: 'filled',
    size: 'lg',
  },
})
