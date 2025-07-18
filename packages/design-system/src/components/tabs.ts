import { defineSlotRecipe } from '@chakra-ui/react'
import { tabsAnatomy } from '@chakra-ui/react/anatomy'

export const tabsRecipe = defineSlotRecipe({
  slots: tabsAnatomy.keys(),
  variants: {
    variant: {
      line: {
        indicator: {
          h: 2,
        },
        trigger: {
          h: 'unset',
          color: '{colors.blackAlpha.700}',
          fontSize: 'md',
          fontWeight: 400,
          _selected: {
            color: '{colors.primary.default}',
            _horizontal: {
              '--indicator-color': '{colors.primary.light}',
              '--indicator-thickness': '3px',
            },
          },
        },
        list: {
          borderBottomWidth: '1px',
        },
        content: {
          w: 'full',
          py: 4,
        },
      },
    },
    size: {
      md: {
        trigger: {
          padding: 4,
        },
      },
    },
  },
  defaultVariants: {
    variant: 'line',
    size: 'md',
  },
})
