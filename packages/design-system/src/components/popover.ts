import { defineSlotRecipe } from '@chakra-ui/react'
import { popoverAnatomy } from '@chakra-ui/react/anatomy'

export const popoverRecipe = defineSlotRecipe({
  slots: popoverAnatomy.keys(),
  variants: {
    size: {
      sm: {
        content: {
          width: '266px',
        },
      },
      md: {
        content: {
          width: '400px',
        },
        body: {
          padding: 2,
        },
      },
    },
    variant: {
      base: {
        content: {
          bg: 'white',
        },
        arrowTip: {
          borderWidth: '0',
        },
      },
      dark: {
        content: {
          bg: 'blackAlpha.900',
        },
        arrowTip: {
          bg: 'blackAlpha.900!important',
          borderWidth: '0',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
