import { defineRecipe } from '@chakra-ui/react'

export const radiomarkRecipe = defineRecipe({
  className: 'chakra-radiomark',
  base: {
    borderWidth: '2px',
    borderColor: '{colors.blackAlpha.600}',
    cursor: 'radio',
    outline: 0,
    bg: 'white',
    boxShadow: 'none',
    _focus: {
      boxShadow: 'none',
    },
    _focusVisible: {
      outline: '2px solid',
      outlineOffset: '2px',
      boxShadow: 'none',
    },
    _disabled: {
      opacity: '0.5',
      cursor: 'disabled',
    },
    _checked: {
      bg: 'white',
      borderColor: '{colors.primary.light}',
      outline: 0,
      boxShadow: 'none',

      _hover: {
        borderColor: '{colors.primary.light}',
        boxShadow: 'none',
      },
    },
    _hover: {
      boxShadow: 'none',
      bg: 'white',
    },

    '& .dot': {
      height: '100%',
      width: '100%',
      borderRadius: 'full',
      bg: '{colors.primary.light}',
      scale: '0.6',
    },
  },
  variants: {
    variant: {
      solid: {
        borderWidth: '3px',
        borderColor: '{colors.blackAlpha.600}',
        _checked: {
          bg: 'white',
          borderColor: '{colors.primary.light}',
        },
      },
    },
    size: {
      xs: {
        boxSize: '3',
      },

      sm: {
        boxSize: '4',
      },

      md: {
        boxSize: '5',
      },

      lg: {
        boxSize: '6',
      },
    },
  },

  defaultVariants: {
    variant: 'solid',
    size: 'md',
  },
})
