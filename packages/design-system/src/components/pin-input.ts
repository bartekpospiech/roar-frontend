import { defineSlotRecipe } from '@chakra-ui/react'
import { pinInputAnatomy } from '@chakra-ui/react/anatomy'

export const pinInputRecipe = defineSlotRecipe({
  slots: pinInputAnatomy.keys(),
  base: {
    input: {
      _disabled: {
        opacity: 0.7,
        cursor: 'not-allowed',
        pointerEvents: 'none',
        bgColor: 'blackAlpha.100',
      },
    },
  },
  variants: {
    variant: {
      outline: {
        input: {
          borderRadius: '4px',
          bg: 'blackAlpha.100',
          border: '1px solid {colors.blackAlpha.600}',
          focusRingColor: '#00A0D0',
          _placeholder: { color: 'blackAlpha.700' },
          _invalid: {
            borderColor: 'error',
            boxShadow: 'none',
          },
        },
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
  },
})
