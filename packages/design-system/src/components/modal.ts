import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Modal: Dict = defineStyleConfig({
  baseStyle: {
    overlay: {
      bg: 'rgba(89, 89, 89, 0.8)',
    },
    dialog: {
      bg: 'white',
      borderRadius: '2xl',
      padding: '1rem',
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.1)',
    },
    closeButton: {
      color: 'gray.500',
      w: '2.5rem',
      h: '2.5rem',
    },
  },
})
