import { defineSlotRecipe } from '@chakra-ui/react'
import { menuAnatomy } from '@chakra-ui/react/anatomy'

export const menuRecipe = defineSlotRecipe({
  slots: menuAnatomy.keys(),
  base: {
    content: {
      borderRadius: 'lg',
      borderColor: '{colors.blackAlpha.400}',
      borderWidth: '1px',
      boxShadow: 'lg',
      overflowY: 'auto',
      maxH: '260px',
      px: 2,
    },
    item: {
      display: 'flex',
      color: '{colors.blackAlpha.800}',
      _focus: { bg: '{colors.brand.100}' },
      _hover: { bg: '{colors.brand.100}', cursor: 'pointer' },
    },
  },
  variants: {
    size: {
      md: {
        content: {
          minW: '3xs',
        },
        item: {
          fontSize: 'md',
          py: 2,
        },
      },
    },
  },
})
