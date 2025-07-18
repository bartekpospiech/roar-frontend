import { defineSlotRecipe } from '@chakra-ui/react'
import { tooltipAnatomy } from '@chakra-ui/react/anatomy'

export const tooltipRecipe = defineSlotRecipe({
  slots: tooltipAnatomy.keys(),
  base: {
    content: {
      bg: '{colors.blackAlpha.900}',
      color: '{colors.blackAlpha.400}',
      borderRadius: '4px',
      fontWeight: '400',
      maxW: 'full',
    },
  },
  variants: {
    size: {
      sm: {
        content: {
          fontSize: 'xs',
          px: 2,
          py: 1,
          maxW: 240,
        },
      },
      md: {
        content: {
          fontSize: 'sm',
          px: 4,
          py: 2,
        },
      },
      lg: {
        content: {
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
