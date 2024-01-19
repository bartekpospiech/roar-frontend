import { defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const MenuLink: Dict = defineStyle({
  baseStyle: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    color: 'blackAlpha.800',
    _focus: { bg: 'brand.100' },
    _hover: { bg: 'brand.100' },
    svg: {
      color: 'primary.default',
    },
  },
})
