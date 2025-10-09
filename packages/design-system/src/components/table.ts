import { defineSlotRecipe } from '@chakra-ui/react'
import { tableAnatomy } from '@chakra-ui/react/anatomy'

export const tableRecipe = defineSlotRecipe({
  slots: tableAnatomy.keys(),
  base: {
    root: {
      w: 'full',
    },
    body: {
      bgColor: 'white',
      px: 4,
      fontSize: 'sm',
      w: 'auto',
    },
    cell: {
      height: '48px',
      py: 2,
      paddingBlock: 0,
      paddingInline: 0,
    },
    columnHeader: {
      py: 2,
      px: 4,
      color: '{colors.primary.default}',
      textAlign: 'left',
      fontSize: 'sm',
      textTransform: 'none',
      letterSpacing: 'normal',
      borderBottom: '1px solid',
      borderColor: '{colors.blackAlpha.400}',
      lineHeight: 'normal',
      fontWeight: 'bold',
      bgColor: '{colors.blackAlpha.100}',
    },
  },
  variants: {
    size: {
      sm: {
        cell: {
          height: '40px',
        },
      },
      md: {
        cell: {
          py: 2,
          height: '48px',
        },
      },
      lg: {
        cell: {
          py: 2,
          height: '60px',
        },
      },
    },
  },
})
