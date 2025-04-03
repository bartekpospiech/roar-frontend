import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { tableAnatomy } from '@chakra-ui-v3/react/anatomy'

export const tableRecipe = defineSlotRecipe({
  slots: tableAnatomy.keys(),
  variants: {
    variant: {
      simple: {},
    },
    size: {},
  },
})
