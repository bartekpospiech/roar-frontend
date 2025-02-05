import { defineSlotRecipe } from '@chakra-ui-v3/react'
import { tagAnatomy } from '@chakra-ui-v3/react/anatomy'

export const tagRecipe = defineSlotRecipe({
  slots: tagAnatomy.keys(),
  base: {
    root: {
      border: '1px solid',
      borderColor: 'transparent',
      borderRadius: 'full',
    },
    label: {
      whiteSpace: 'normal',
      overflow: 'visible',
      textWrap: 'nowrap',
      textOverflow: 'clip',
    },
    closeTrigger: {
      fontSize: '20px',
      color: '{colors.primary.light}',
      opacity: '1',
    },
  },
  variants: {
    size: {
      sm: { root: { px: 2, py: 1, fontSize: 'sm' } },
      md: { root: { px: 4, py: '6px', fontSize: 'sm' } },
      lg: { root: { px: 6, py: 2, fontSize: 'base' } },
    },
    variant: {
      subtle: {
        root: {
          bg: '{colors.brand.100}',
          color: '{colors.brand.600}',
          borderColor: '{colors.brand.400}',
        },
        label: {
          fontWeight: '400',
        },
      },
      solid: {
        root: {
          bg: '{colors.brand.100}',
          borderColor: '{colors.brand.400}',
        },
        label: {
          color: '{colors.primary.default}',
          fontWeight: '400',
        },
      },
      warning: {
        root: {
          bg: '{colors.yellow.100}',
          borderColor: '{colors.yellow.300}',
        },
        label: {
          color: '{colors.blackAlpha.900}',
          fontWeight: '400',
        },
      },
      danger: {
        root: {
          bg: '{colors.red.100}',
          borderColor: '{colors.red.200}',
        },
        label: {
          color: '{colors.red.700}',
          fontWeight: '400',
        },
      },
      error: {
        root: {
          bg: '{colors.error}',
          borderColor: '{colors.error}',
        },
        label: {
          color: 'white',
          fontWeight: '400',
        },
      },
      gray: {
        root: {
          bg: '{colors.blackAlpha.100}',
          borderColor: '{colors.blackAlpha.300}',
        },
        label: {
          color: '{colors.blackAlpha.800}',
          fontWeight: '400',
        },
      },
      success: {
        root: {
          bg: '{colors.green.100}',
          borderColor: '{colors.green.400}',
        },
        label: {
          color: '{colors.success}',
          fontWeight: '400',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
