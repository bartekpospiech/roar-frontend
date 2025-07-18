import { alertAnatomy } from '@chakra-ui/react/anatomy'
import { defineSlotRecipe } from '@chakra-ui/react'

export const alertSlotRecipe = defineSlotRecipe({
  slots: alertAnatomy.keys(),
  base: {
    root: {
      borderRadius: 'sm',
      padding: 2,
      borderLeftWidth: '3px',
      borderLeftRadius: 'md',
    },
    title: {
      color: '{colors.black}',
    },
    indicator: {
      h: 6,
      w: 6,
    },
  },
  variants: {
    status: {
      info: {
        root: {
          borderLeftColor: '{colors.primary.light}',
        },
      },
      warning: {
        root: {
          borderLeftColor: '{colors.warning}',
        },
      },
      success: {
        root: {
          borderLeftColor: '{colors.green.500}',
        },
      },
      error: {
        root: {
          borderLeftColor: '{colors.error}',
        },
      },
      neutral: {
        root: {
          borderLeftColor: '{colors.blackAlpha.400}',
        },
      },
    },
  },
})
