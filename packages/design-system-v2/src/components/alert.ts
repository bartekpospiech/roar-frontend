import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { alertAnatomy } from '@chakra-ui-v3/react/anatomy'
import { colorStatus } from '@roar/utils'

// TODO: Need to apply data-status on the component
// https://www.chakra-ui.com/guides/theming-recipe-dynamic-styling

export const alertRecipe = defineSlotRecipe({
  slots: alertAnatomy.keys(),
  base: {
    root: {
      p: 3,
      borderRadius: 'md',
      bgColor: 'white',
      maxW: 'md',
      w: 'md',
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.1)',
    },
    description: {
      color: '{colors.blackAlpha.600}',
      fontSize: 13,
    },
    title: {
      fontWeight: '700',
      color: '{colors.blackAlpha.700}',
      fontSize: 16,
      lineHeight: 2,
    },
    indicator: {
      // color: colorStatus(status),
      mt: 1,
      ml: 1,
    },
  },
})
