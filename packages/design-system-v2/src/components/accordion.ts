import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { accordionAnatomy } from '@chakra-ui-v3/react/anatomy'

export const accordionRecipe = defineSlotRecipe({
  slots: accordionAnatomy.keys(),
  base: {
    item: {
      borderTop: 'none',
      borderBottom: 'none',
      bg: 'white',
    },
    itemTrigger: {
      px: 6,
      minH: 14,
      borderTop: 'none',
      borderBottom: '1px solid',
      borderColor: '{colors.blackAlpha.300}',
      _hover: {
        bg: '{colors.brand.100}',
      },
    },
    itemContent: {
      py: 4,
      px: 4,
      borderTop: '1px solid',
      borderColor: '{colors.blackAlpha.300}',
    },
    itemIndicator: {
      color: '{colors.primary.light}',
    },
  },
})
