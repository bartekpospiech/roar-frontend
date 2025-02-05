import { defineSemanticTokens } from '@chakra-ui-v3/react'

export const semanticTokens = defineSemanticTokens({
  colors: {
    error: { value: '#BA1A1A' },
    success: { value: '#366B00' },
    warning: { value: '#FFAE00' },
    text: {
      default: { value: '{colors.black}' },
      muted: { value: '{colors.blackAlpha.600}' },
      subtle: { value: '{colors.blackAlpha.400}' },
    },
    primary: {
      default: { value: '#034B70' },
      light: { value: '#00A0D0' },
    },
    secondary: {
      default: { value: '#706467' },
      dark: { value: '#4D3E42' },
      light: { value: '#E9E5E6' },
    },
    tertiary: {
      default: { value: '#945147' },
      dark: { value: '#822B1D' },
      light: { value: '#F0DFD6' },
    },
  },
})
