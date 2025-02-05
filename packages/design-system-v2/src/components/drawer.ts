import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { drawerAnatomy } from '@chakra-ui-v3/react/anatomy'

export const drawerRecipe = defineSlotRecipe({
  slots: drawerAnatomy.keys(),
  base: {
    backdrop: {
      bg: 'rgba(0, 0, 0, 0.4)',
    },
    body: {
      overflowY: 'auto',
    },
    header: {
      fontSize: 'xl',
      fontWeight: 'normal',
    },
    content: {
      bg: 'white',
      padding: 2,
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.3)',
    },
    closeTrigger: {
      color: '{colors.gray.500}',
      w: '2.5rem',
      h: '2.5rem',
    },
  },
  variants: {
    size: {
      md: {
        content: {
          maxWidth: '391px',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
