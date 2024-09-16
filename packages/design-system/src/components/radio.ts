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
      borderColor: 'blackAlpha.600',
      borderWidth: '3px',
      outline: 0,
      boxShadow: 'none',
      _focus: {
        boxShadow: 'none',
      },
      _checked: {
        bg: 'white',
        borderColor: 'primary.light',
        outline: 0,
        boxShadow: 'none',
        _before: {
          content: '""',
          bg: "primary.light",
          width: "70%",
          height: "70%",
        },
        _hover: {
          borderColor: 'primary.light',
          boxShadow: 'none',
        },
      },
      _hover: {
        boxShadow: 'none',
        bg: 'white!important',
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
