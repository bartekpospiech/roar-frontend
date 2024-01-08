import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Checkbox: Dict = defineStyleConfig({
  baseStyle: {
    label: defineStyle({
      fontSize: 'md',
      marginLeft: 3,
    }),
    container: defineStyle({
      position: 'static',
    }),
    control: defineStyle({
      ring: 0,
      borderRadius: 'sm',
      _checked: {
        bg: 'brand.600',
        borderColor: 'brand.600',
        _hover: {
          bg: 'brand.700',
          borderColor: 'brand.700',
        },
      },
      _indeterminate: {
        bg: 'brand.600',
        borderColor: 'brand.600',
      },
    }),
  },
  sizes: {
    md: {
      control: defineStyle({
        boxSize: 4,
      }),
      icon: defineStyle({
        size: 'sm',
      }),
    },
    lg: {
      control: defineStyle({
        boxSize: 6,
      }),
      icon: defineStyle({
        size: 'lg',
      }),
    },
  },
  defaultProps: {
    size: 'lg',
  },
})
