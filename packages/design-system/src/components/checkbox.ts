import { defineSlotRecipe } from '@chakra-ui/react'
import { checkboxAnatomy } from '@chakra-ui/react/anatomy'

export const checkboxRecipe = defineSlotRecipe({
  slots: checkboxAnatomy.keys(),
  base: {
    root: {
      position: 'static',
    },
    label: {
      marginLeft: 3,
      color: '{colors.text.muted}',
    },
    control: {
      ring: 0,
      borderRadius: 'sm',
      borderColor: '{colors.blackAlpha.600}',
      _checked: {
        bg: '{colors.brand.600}',
        borderColor: '{colors.brand.600}',
        _hover: {
          bg: '{colors.brand.700}',
          borderColor: '{colors.brand.700}',
        },
      },
      _indeterminate: {
        _checked: {
          bgColor: '{colors.brand.600}',
          borderColor: '{colors.brand.600}',
        },
      },
    },
    indicator: {
      strokeWidth: '1.2 !important',
    },
  },
  variants: {
    size: {
      md: {
        control: {
          boxSize: 4,
        },
        icon: {
          size: 'md',
        },
      },
      lg: {
        control: {
          boxSize: 6,
          _checked: {
            bgColor: '{colors.brand.600}',
            borderColor: '{colors.brand.600}',
            _hover: {
              bg: '{colors.brand.700}',
              borderColor: '{colors.brand.700}',
            },
          },
          _indeterminate: {
            _checked: {
              bgColor: '{colors.brand.600}',
              borderColor: '{colors.brand.600}',
            },
          },
        },
        icon: {
          fontSize: '13px',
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
