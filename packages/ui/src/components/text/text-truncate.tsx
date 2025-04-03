import { TextProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Text } from '../text/text'

type TextTruncateProps = {
  children: ReactNode
  maxWidth?: string
} & TextProps

export const TextTruncate = ({ children, maxWidth = '100%', ...TextProps }: TextTruncateProps) => (
  <Text isTruncated maxWidth={maxWidth} whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis" {...TextProps}>
    {children}
  </Text>
)
