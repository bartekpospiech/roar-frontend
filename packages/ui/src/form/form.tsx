import { ReactNode } from 'react'
import { chakra, FormControlProps } from '@chakra-ui/react'

type FormProps = {
  onSubmit?: () => void
  onReset?: () => void
  children: ReactNode
} & FormControlProps

export const Form = ({
  onSubmit,
  onReset,
  children,
  ...FormControlProps
}: FormProps) => (
  <chakra.form onSubmit={onSubmit} onReset={onReset} {...FormControlProps}>
    {children}
  </chakra.form>
)
