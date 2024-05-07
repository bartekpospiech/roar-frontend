import { defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Menu: Dict = defineStyle({
  baseStyle: {
    list: defineStyle({
      borderRadius: 'lg',
      borderColor: 'blackAlpha.400',
      borderWidth: '1px',
      boxShadow: 'lg',
      overflowY: 'auto',
      maxH: '247px',
      px: 2,
    }),
    item: defineStyle({
      display: 'flex',
      color: 'blackAlpha.800',
      _focus: { bg: 'brand.100' },
      _hover: { bg: 'brand.100' },
      svg: {
        color: 'primary.default',
      },
    }),
    groupTitle: defineStyle({
      color: 'blackAlpha.900',
      fontWeight: 'normal',
      fontSize: 'md',
      textTransform: 'uppercase',
      letterSpacing: 'wide',
      borderBottom: '1px solid',
      borderColor: 'blackAlpha.300',
      pb: 2,
    }),
    button: defineStyle({
      display: 'inline-flex',
      w: 'fit-content',
      alignItems: 'center',
      justifyContent: 'center',
    }),
  },
  variants: {
    simple: {
      button: {
        border: 'none',
        color: 'blackAlpha.700',
        p: 'unset'
      }
    },
    grey: {
      button: {
        border: '2px solid',
        borderColor: 'blackAlpha.300',
        borderRadius: 'base',
        color: 'brand.600',
        fontWeight: 'semibold',
        px: 6,
        h: 12,
      }      
    }
  }
})
