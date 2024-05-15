import { Divider as ChakraDivider, DividerProps as ChakraDividerProps } from '@chakra-ui/react'

type DividerProps = {
  orientation?: ChakraDividerProps['orientation']
  size?: string
  variant?: 'solid' | 'dashed'
} & ChakraDividerProps

export const Divider = ({
  orientation = 'vertical',
  size,
  variant,
  ...ChakraDividerProps
}: DividerProps): JSX.Element => (
  <ChakraDivider orientation={orientation} size={size} variant={variant} {...ChakraDividerProps} />
)
