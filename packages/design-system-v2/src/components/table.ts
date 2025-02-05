import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { tableAnatomy } from '@chakra-ui-v3/react/anatomy'

export const tableRecipe = defineSlotRecipe({
  slots: tableAnatomy.keys(),
  variants: {
    variant: {
      simple: {
        root: {
          w: 'full',
        },
        body: {
          bgColor: 'white',
          '& td': {
            px: 4,
          },
        },
        header: {
          '& th': {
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
          },
        },
      },
    },
    size: {
      sm: {
        body: {
          '& td': {
            py: 0,
          },
          '& tr': {
            height: '40px',
          },
        },
      },
      md: {
        body: {
          '& td': {
            py: 1,
          },
          '& tr': {
            height: '48px',
          },
        },
      },
      lg: {
        body: {
          '& td': {
            py: 2,
          },
          '& tr': {
            height: '60px',
          },
        },
      },
    },
  },
  defaultVariants: {
    variant: 'simple',
    size: 'md',
  },
})
