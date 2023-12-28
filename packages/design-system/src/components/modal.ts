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
      position: 'absolute',
      top: { base: '1rem', lg: '-1.5rem' },
      right: { base: '1rem', lg: '-1.5rem' },
      color: 'blackAlpha.100',
      bg: 'brand.600',
      borderRadius: 'full',
      w: '4rem',
      h: '4rem',
      size: 'lg',
    },
  },
})
