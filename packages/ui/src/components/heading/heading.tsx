import { Heading as ChakraHeading, HeadingProps as ChakraHeadingProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import '@fontsource/noto-sans/400.css'
import '@fontsource/noto-sans/700.css'

type HeadingProps = {
  children: ReactNode
  noOfLines?: number
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  color?: ChakraHeadingProps['color']
} & ChakraHeadingProps

export const Heading = ({
  as,
  size,
  children,
  noOfLines,
  color = 'text.default',
  ...ChakraHeadingProps
}: HeadingProps) => (
  <ChakraHeading as={as} color={color} size={size} noOfLines={noOfLines} fontFamily="Noto Sans" {...ChakraHeadingProps}>
    {children}
  </ChakraHeading>
)
