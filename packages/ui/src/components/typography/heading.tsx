import { Heading as ChakraHeading, HeadingProps as ChakraHeadingProps } from '@chakra-ui/react'

type HeadingProps = {
  fontWeight?: ChakraHeadingProps['fontWeight']
  lineHeight?: ChakraHeadingProps['lineHeight']
} & ChakraHeadingProps

export const Heading = ({ fontWeight = 'bold', lineHeight = 'shorter', ...ChakraHeadingProps }: HeadingProps) => (
  <ChakraHeading fontWeight={fontWeight} lineHeight={lineHeight} {...ChakraHeadingProps} />
)
