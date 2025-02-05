import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { selectAnatomy } from '@chakra-ui-v3/react/anatomy'

export const selectRecipe = defineSlotRecipe({
  slots: selectAnatomy.keys(),
  base: {
    indicator: {
      color: '{colors.brand.600}',
    },
  },
  variants: {
    size: {
      sm: { root: { fontSize: 'sm' } },
      md: { root: { fontSize: 'md' } },
      lg: { root: { fontSize: 'md' } },
    },
    variant: {
      filled: {
        root: {
          bg: '{colors.blackAlpha.100}',
          borderColor: '{colors.blackAlpha.400}',
          borderWidth: '1px',
          _placeholder: { color: '{colors.blackAlpha.800}' },
          _focus: { borderColor: '{colors.blackAlpha.300}', bg: '{colors.blackAlpha.100}' },
          _hover: { bg: '{colors.blackAlpha.100}' },
        },
      },
    },
  },
  defaultVariants: {
    variant: 'filled',
    size: 'lg',
  },
})
