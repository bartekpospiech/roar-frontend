import { theme } from '@chakra-ui/react'

import '@fontsource/noto-sans/400.css'
import '@fontsource/noto-sans/600.css'
import '@fontsource/noto-sans/700.css'

export const typography = {
  fonts: {
    ...theme.fonts,
    body: 'Noto Sans, system-ui, sans-serif',
    heading: 'Noto Sans, system-ui, sans-serif',
  },
  fontSizes: {
    ...theme.fontSizes,
    xs: '13px',
    sm: '14px',
  },
}
