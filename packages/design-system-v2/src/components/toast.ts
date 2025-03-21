import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { toastAnatomy } from '@chakra-ui-v3/react/anatomy'

export const toastRecipe = defineSlotRecipe({
  slots: toastAnatomy.keys(),
  base: {
    root: {
      borderRadius: 'sm',
      padding: 4,
      '&[data-type=error], &[data-type=success]': {
        borderLeftWidth: '3px',
        borderLeftRadius: 'md',
        color: '{colors.blackAlpha.800}',
      },
      '&[data-type=success]': {
        borderLeftColor: '{colors.green.500}',
        backgroundColor: '{colors.green.100}',
        '& svg:not(.chakra-toast__closeTrigger > svg)': {
          color: '{colors.green.500}',
        },
      },
      '&[data-type=error]': {
        borderLeftColor: '{colors.red.600}',
        backgroundColor: '{colors.red.100}',
        '& svg:not(.chakra-toast__closeTrigger > svg)': {
          color: '{colors.red.600}',
        },
      },
    },
  },
})
