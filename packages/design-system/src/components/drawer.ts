import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Drawer: Dict = defineStyleConfig({
  baseStyle: {
    overlay: {
      bg: 'rgba(0, 0, 0, 0.4)',
    },
    body: {
      overflowY: 'auto',
    },
    header: {
      fontSize: 'xl',
      fontWeight: 'normal',
    },
    dialog: {
      bg: 'white',
      padding: 2,
      boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.3)',
    },
    closeButton: {
      color: 'gray.500',
      w: '2.5rem',
      h: '2.5rem',
    },
  },
  sizes: {
    md: {
      dialog: {
        maxWidth: '391px'
      },      
    }
  },
  defaultProps: {
    size: 'md',
  },
})
