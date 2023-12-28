import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Table: Dict = defineStyleConfig({
  variants: {
    simple: {
      thead: {
        th: {
          py: 4,
          px: 6,
          color: 'brand.900',
          textAlign: 'left',
          fontSize: 'md',
          textTransform: 'none',
          letterSpacing: 'normal',
          borderBottom: '1px solid',
          borderColor: 'brand.300',
          lineHeight: 'normal',
        },
      },
    },
  },
  defaultProps: {
    variant: 'simple',
  },
})
