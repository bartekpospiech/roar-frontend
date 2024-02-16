import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Radio: Dict = defineStyleConfig({
  baseStyle: {
    label: defineStyle({
      fontSize: 'sm',
      marginLeft: 3,
      outline: 0,
      _checked: { outline: 0 },
    }),
    container: defineStyle({
      position: 'static',
    }),
    control: defineStyle({
      borderColor: 'gray.300',
      outline: 0,
      _checked: {
        bg: 'brand.600',
        borderColor: 'brand.600',
        outline: 0,
        _hover: {
          borderColor: 'brand.600',
        },
      },
      _hover: {
        borderColor: 'brand.500',
      },
    }),
  },
  sizes: {
    md: {
      control: defineStyle({
        borderWidth: 4,
      }),
    },
    lg: {
      control: defineStyle({
        boxSize: 6,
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
