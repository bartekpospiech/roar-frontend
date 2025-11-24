import { defineSlotRecipe } from '@chakra-ui/react'
import { radioGroupAnatomy } from '@chakra-ui/react/anatomy'
import { radiomarkRecipe } from './radiomark.js'

export const radioGroupSlotRecipe = defineSlotRecipe({
  slots: radioGroupAnatomy.keys(),
  base: {
    item: {
      fontSize: 'sm',
      marginLeft: 3,
      outline: 0,
      _checked: { outline: 0 },
    },
    root: {
      position: 'static',
      outline: 'inherit',
    },
    itemControl: radiomarkRecipe.base,
  },
  variants: {
    variant: {
      solid: {
        itemControl: radiomarkRecipe.variants?.variant?.solid,
      },
    },
    size: {
      md: {
        itemControl: {
          borderWidth: 4,
        },
      },
      lg: {
        itemControl: {
          boxSize: 6,
        },
        label: {
          fontSize: 'sm',
        },
      },
    },
  },
  defaultVariants: {
    size: 'lg',
    variant: 'solid',
  },
})
