import { defineRecipe } from '@chakra-ui/react'

export const inputRecipe = defineRecipe({
  base: {
    borderRadius: '4px',
    borderWidth: '1px',
  },
  variants: {
    variant: {
      outline: {
        borderRadius: '4px',
        bg: '{colors.blackAlpha.100}',
        borderColor: '{colors.blackAlpha.600}',
        focusRingColor: '#00A0D0',
        _placeholder: { color: '{colors.blackAlpha.700}', fontSize: 'sm' },
        _invalid: {
          borderColor: 'error',
          boxShadow: 'none',
        },
      },
    },
    size: {
      sm: { fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'md', px: 6, py: 4 },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'lg',
  },
})
