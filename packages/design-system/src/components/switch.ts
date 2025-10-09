import { defineSlotRecipe } from '@chakra-ui/react'
import { switchAnatomy } from '@chakra-ui/react/anatomy'

export const switchRecipe = defineSlotRecipe({
  slots: switchAnatomy.keys(),
  base: {
    control: {
      bgColor: 'blackAlpha.400',
      _checked: {
        '&[data-state=checked]': {
          bgColor: 'primary.light',
        },
      },
    },
    label: {
      color: 'blackAlpha.900',
    },
  },
})
