import { ReactNode } from 'react'
import { chakra, FormControlProps } from '@chakra-ui/react'

type FormProps = {
  onSubmit?: () => void
  onReset?: () => void
  action?: () => void
  children: ReactNode
} & FormControlProps

export const Form = ({ onSubmit, onReset, children, action, ...FormControlProps }: FormProps) => (
  <chakra.form onSubmit={onSubmit} onReset={onReset} action={action} {...FormControlProps}>
    {children}
  </chakra.form>
)
