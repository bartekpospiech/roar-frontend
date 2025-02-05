import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { tooltipAnatomy } from '@chakra-ui-v3/react/anatomy'

export const tooltipRecipe = defineSlotRecipe({
  slots: tooltipAnatomy.keys(),
  base: {
    trigger: {
      bg: '#3D3D3D',
      color: 'white',
      borderRadius: 'md',
      fontWeight: '400',
      shadow: 'md',
    },
  },
  variants: {
    size: {
      sm: {
        trigger: {
          fontSize: 'xs',
          px: 2,
          py: 1,
          maxW: 240,
        },
      },
      md: {
        trigger: {
          fontSize: 'sm',
          px: 3,
          py: 1,
        },
      },
      lg: {
        trigger: {
          fontSize: 'md',
          px: 4,
          py: 2,
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
