import { defineSlotRecipe } from '@chakra-ui/react'
import { dialogAnatomy } from '@chakra-ui/react/anatomy'

export const dialogRecipe = defineSlotRecipe({
  slots: dialogAnatomy.keys(),
  base: {
    backdrop: {
      bg: 'rgba(0, 0, 0, 0.4)',
    },
    content: {
      bg: 'white',
      borderRadius: '2xl',
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.1)',
    },
    title: {
      fontSize: 'lg',
      fontWeight: 700,
      color: 'primary.default',
    },
    body: {
      fontSize: 'md',
      fontWeight: 400,
    },
    closeTrigger: {
      color: '{colors.gray.500}',
      w: '2.5rem',
      h: '2.5rem',
    },
  },
  variants: {
    size: {
      lg: {
        content: {
          maxW: '504px',
        },
      },
    },
  },
})
