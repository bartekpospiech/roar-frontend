import { defineRecipe } from '@chakra-ui-v3/react'

export const menuLinkRecipe = defineRecipe({
  base: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    color: '{colors.blackAlpha.800}',
    _focus: { bg: '{colors.brand.100}' },
    _hover: { bg: '{colors.brand.100}' },
    '& svg': {
      color: '{colors.primary.default}',
    },
  },
})
