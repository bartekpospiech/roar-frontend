import { Text as ChakraText, TextProps as ChakraTextProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import '@fontsource/noto-sans/400.css'
import '@fontsource/noto-sans/600.css'
import '@fontsource/noto-sans/700.css'

type TextProps = {
  children: ReactNode
  as?:
    | 'b'
    | 'i'
    | 'u'
    | 'abbr'
    | 'cite'
    | 'code'
    | 'del'
    | 'em'
    | 'ins'
    | 'kbd'
    | 'mark'
    | 's'
    | 'samp'
    | 'sub'
    | 'sup'
    | 'var'
} & ChakraTextProps

export const Text = ({
  as,
  children,
  color = 'text.default',
  fontWeight = 'normal',
  ...ChakraTextProps
}: TextProps): JSX.Element => (
  <ChakraText as={as} color={color} fontWeight={fontWeight} fontFamily="Noto Sans" {...ChakraTextProps}>
    {children}
  </ChakraText>
)
