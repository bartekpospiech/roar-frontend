import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Input: Dict = defineStyleConfig({
  baseStyle: {
    borderRadius: 'base',
    borderWidth: '1px',
  },
  variants: {
    filled: {
      field: {
        bg: 'blackAlpha.100',
        borderColor: 'blackAlpha.400',
        _placeholder: { color: 'blackAlpha.800' },
        _focus: { borderColor: 'blackAlpha.300', bg: 'blackAlpha.100' },
        _hover: { bg: 'blackAlpha.100' },
      },
      addon: {
        borderColor: 'blackAlpha.400',
        bg: 'blackAlpha.100',
        color: 'blackAlpha.900',
        minW: '145px',
      },
      element: {
        paddingRight: '15',
      },
    },
  },
  sizes: {
    sm: { field: { fontSize: 'sm' } },
    md: { field: { fontSize: 'md' } },
    lg: { field: { fontSize: 'md', px: 6, py: 4 } },
  },
  defaultProps: {
    variant: 'filled',
    size: 'lg',
  },
})
