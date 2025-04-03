import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Table: Dict = defineStyleConfig({
  variants: {
    simple: {
      table: {
        w: 'full',
      },
      tbody: {
        bgColor: 'white',
        td: {
          px: 4,
          fontSize: 'sm',
          w: 'auto',
        },
      },
      thead: {
        th: {
          py: 2,
          px: 4,
          color: 'primary.default',
          textAlign: 'left',
          fontSize: 'sm',
          textTransform: 'none',
          letterSpacing: 'normal',
          borderBottom: '1px solid',
          borderColor: 'blackAlpha.400',
          lineHeight: 'normal',
          w: 'auto',
        },
      },
    },
  },
  sizes: {
    sm: {
      tbody: {
        td: {
          py: 0,
        },
        tr: {
          height: '40px',
        },
      },
    },
    md: {
      tbody: {
        td: {
          py: 1,
        },
        tr: {
          height: '48px',
        },
      },
    },
    lg: {
      tbody: {
        td: {
          py: 2,
        },
        tr: {
          height: '60px',
        },
      },
    },
  },
  defaultProps: {
    variant: 'simple',
    size: 'md',
  },
})
