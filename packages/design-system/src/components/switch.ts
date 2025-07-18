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
              height: '12px',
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
