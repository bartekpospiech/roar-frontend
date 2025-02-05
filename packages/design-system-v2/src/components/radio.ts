import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { radioGroupAnatomy } from '@chakra-ui-v3/react/anatomy'

export const radioRecipe = defineSlotRecipe({
  slots: radioGroupAnatomy.keys(),
  base: {
    label: {
      fontSize: 'sm',
      marginLeft: 3,
      outline: 0,
      _checked: { outline: 0 },
    },
    root: {
      position: 'static',
    },
    itemControl: {
      borderColor: '{colors.blackAlpha.600}',
      borderWidth: '3px',
      outline: 0,
      boxShadow: 'none',
      _focus: {
        boxShadow: 'none',
      },
      _checked: {
        bg: 'white',
        borderColor: '{colors.primary.light}',
        outline: 0,
        boxShadow: 'none',
        _before: {
          content: '""',
          bg: '{colors.primary.light}',
          width: '70%',
          height: '70%',
        },
        _hover: {
          borderColor: '{colors.primary.light}',
          boxShadow: 'none',
        },
      },
      _hover: {
        boxShadow: 'none',
        bg: 'white!important',
      },
    },
  },
  variants: {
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
  },
})
