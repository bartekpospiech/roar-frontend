import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { tabsAnatomy } from '@chakra-ui-v3/react/anatomy'

export const tabsRecipe = defineSlotRecipe({
  slots: tabsAnatomy.keys(),
  variants: {
    variant: {
      line: {
        trigger: {
          color: '{colors.blackAlpha.700}',
          _selected: {
            color: '{colors.primary.default}',
            borderBottomWidth: '3px',
            mb: '-2px',
            borderColor: '{colors.primary.light}',
          },
          _active: {
            bgColor: 'white',
            color: '{colors.primary.default}',
          },
        },
        list: {
          borderBottom: '1px',
        },
        content: {
          w: 'full',
          py: 4,
        },
      },
    },
  },
})
