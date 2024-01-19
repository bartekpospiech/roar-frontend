import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Divider: Dict = defineStyleConfig({
  baseStyle: {
    borderColor: 'gray.200',
  },
})
