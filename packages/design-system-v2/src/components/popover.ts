import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { popoverAnatomy } from '@chakra-ui-v3/react/anatomy'

export const popoverRecipe = defineSlotRecipe({
  slots: popoverAnatomy.keys(),
  variants: {
    size: {
      md: {
        content: {
          width: '400px',
        },
      },
      sm: {
        content: {
          width: '266px',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
