import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { switchAnatomy } from '@chakra-ui-v3/react/anatomy'

export const switchRecipe = defineSlotRecipe({
  slots: switchAnatomy.keys(),
  base: {
    control: {
      padding: 1,
      bg: '{colors.blackAlpha.400}',
      _checked: {
        bg: '{colors.primary.light}',
      },
    },
    thumb: {
      boxShadow: '0px 2px 8px rgba(26, 26, 26, 0.12)',
    },
  },
  variants: {
    size: {
      lg: {
        thumb: {
          _checked: {
            _before: {
              content: '""',
              bg: 'transparent',
              position: 'absolute',
              right: '8px',
              top: '6px',
              width: '4px',
              borderBottom: '3px solid',
              borderRight: '3px solid',
              borderColor: '{colors.primary.light}',
              transform: 'rotate(45deg)',
              height: '7px',
            },
          },
        },
      },
    },
  },
  defaultVariants: {
    size: 'lg',
  },
})
