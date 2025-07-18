import { breadcrumbAnatomy } from '@chakra-ui/react/anatomy'
import { defineSlotRecipe } from '@chakra-ui/react'

export const breadcrumbRecipe = defineSlotRecipe({
  slots: breadcrumbAnatomy.keys(),
  base: {
    root: {
      my: 2,
    },
  },
  variants: {
    variant: {
      plain: {
        link: {
          color: 'blackAlpha.600',
          _hover: {
            color: 'blackAlpha.600',
          },
          _focus: {
            focusRing: 'none',
          },
          _focusVisible: {
            focusRing: 'outside',
          },
        },
        separator: {
          w: 4,
          h: 4,
        },
      },
    },
  },
})
