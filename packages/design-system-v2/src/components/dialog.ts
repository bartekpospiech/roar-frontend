import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { dialogAnatomy } from '@chakra-ui-v3/react/anatomy'

export const dialogRecipe = defineSlotRecipe({
  slots: dialogAnatomy.keys(),
  base: {
    backdrop: {
      bg: 'rgba(0, 0, 0, 0.4)',
    },
    content: {
      bg: 'white',
      borderRadius: '2xl',
      padding: '1rem',
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.1)',
    },
    closeTrigger: {
      color: '{colors.gray.500}',
      w: '2.5rem',
      h: '2.5rem',
    },
  },
})
