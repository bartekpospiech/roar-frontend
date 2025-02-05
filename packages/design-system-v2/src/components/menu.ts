import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { menuAnatomy } from '@chakra-ui-v3/react/anatomy'

export const menuRecipe = defineSlotRecipe({
  slots: menuAnatomy.keys(),
  base: {
    itemGroup: {
      borderRadius: 'lg',
      borderColor: '{colors.blackAlpha.400}',
      borderWidth: '1px',
      boxShadow: 'lg',
      overflowY: 'auto',
      maxH: '247px',
      px: 2,
    },
    item: {
      display: 'flex',
      color: '{colors.blackAlpha.800}',
      _focus: { bg: '{colors.brand.100}' },
      _hover: { bg: '{colors.brand.100}' },
      '& svg': {
        color: '{colors.primary.default}',
      },
    },
    itemGroupLabel: {
      color: '{blackAlpha.900}',
      fontWeight: 'normal',
      fontSize: 'md',
      textTransform: 'uppercase',
      letterSpacing: 'wide',
      borderBottom: '1px solid',
      borderColor: '{colors.blackAlpha.300}',
      pb: 2,
    },
    trigger: {
      display: 'inline-flex',
      w: 'fit-content',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  variants: {
    variant: {
      simple: {
        trigger: {
          border: 'none',
          color: '{colors.blackAlpha.700}',
          p: 'unset',
        },
      },
      grey: {
        trigger: {
          border: '2px solid',
          borderColor: '{colors.blackAlpha.300}',
          borderRadius: 'base',
          color: '{colors.brand.600}',
          fontWeight: 'semibold',
          px: 6,
          h: 12,
        },
      },
    },
  },
})
