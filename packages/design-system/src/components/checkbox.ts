import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Checkbox: Dict = defineStyleConfig({
  baseStyle: {
    label: defineStyle({
      marginLeft: 3,
      color: 'text.muted',
    }),
    container: defineStyle({
      position: 'static',
    }),
    control: defineStyle({
      ring: 0,
      borderRadius: 'sm',
      borderColor: 'blackAlpha.600',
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
    icon: defineStyle({
      strokeWidth: '1.2 !important',
    }),
  },
  sizes: {
    md: {
      control: defineStyle({
        boxSize: 4,
      }),
      icon: defineStyle({
        size: 'md',
      }),
    },
    lg: {
      control: defineStyle({
        boxSize: 6,
      }),
      icon: defineStyle({
        fontSize: '13px',
      }),
      label: defineStyle({
        fontSize: 'sm',
      }),
    },
  },
  defaultProps: {
    size: 'lg',
  },
})
